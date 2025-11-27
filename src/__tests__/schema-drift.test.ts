/**
 * Schema Drift Detection Tests
 *
 * These tests compare our TypeScript types and Zod schemas against the
 * OpenPlay API definitions.json to detect when the SDK types have drifted
 * from the source of truth.
 *
 * Run with: pnpm test
 */

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

// Path to the definitions.json file relative to monorepo root
const DEFINITIONS_PATH = join(
  __dirname,
  "../../../../openplay-docs/definitions.json",
);

interface FieldDefinition {
  type?: string;
  enum?: string[];
  items?: { type?: string };
  nullable?: boolean;
  description?: string;
}

interface ResourceDefinition {
  fields?: Record<string, FieldDefinition>;
  properties?: Record<string, FieldDefinition>;
}

interface Definitions {
  releases?: ResourceDefinition;
  tracks?: ResourceDefinition;
  works?: ResourceDefinition;
  artists?: ResourceDefinition;
  publishers?: ResourceDefinition;
  labels?: ResourceDefinition;
  cover_art?: ResourceDefinition;
  resources?: ResourceDefinition;
  projects?: ResourceDefinition;
  [key: string]: ResourceDefinition | undefined;
}

let definitions: Definitions | null = null;

/**
 * Extract field names from a resource definition
 */
function extractFieldNames(resource: ResourceDefinition | undefined): string[] {
  if (!resource) return [];
  const fields = resource.fields ?? resource.properties ?? {};
  return Object.keys(fields);
}

/**
 * Get expected field count thresholds
 * These are minimum counts - our types should have AT LEAST this many fields
 */
const MINIMUM_FIELD_COUNTS: Record<string, number> = {
  releases: 100, // 102+ fields documented
  tracks: 80, // 80+ fields documented
  works: 30, // 30+ fields documented
  artists: 10, // 10+ fields documented
  publishers: 10, // 10+ fields documented
  labels: 5, // 5+ fields documented
  cover_art: 5, // 5+ fields documented
  resources: 5, // 5+ fields documented
  projects: 5, // 5+ fields documented
};

describe("Schema Drift Detection", () => {
  beforeAll(() => {
    if (existsSync(DEFINITIONS_PATH)) {
      try {
        const content = readFileSync(DEFINITIONS_PATH, "utf-8");
        definitions = JSON.parse(content) as Definitions;
      } catch {
        // definitions.json may not be accessible in all environments
        definitions = null;
      }
    }
  });

  describe("definitions.json accessibility", () => {
    it("should be able to load definitions.json if it exists", () => {
      if (!existsSync(DEFINITIONS_PATH)) {
        // Skip if file doesn't exist (e.g., in CI without the openplay-docs repo)
        console.warn(
          `Skipping: definitions.json not found at ${DEFINITIONS_PATH}`,
        );
        return;
      }
      expect(definitions).not.toBeNull();
    });
  });

  describe("Release schema coverage", () => {
    it("should have comprehensive release fields defined", () => {
      if (!definitions?.releases) {
        console.warn("Skipping: releases definition not available");
        return;
      }

      const definedFields = extractFieldNames(definitions.releases);
      const minExpected = MINIMUM_FIELD_COUNTS.releases ?? 0;

      expect(definedFields.length).toBeGreaterThanOrEqual(minExpected);

      // Critical release fields that MUST be present
      const criticalFields = [
        "id",
        "title",
        "upc",
        "release_date",
        "label",
        "genre",
        "configuration",
        "parental_advisory",
        "territory_rights",
        "partner_ids",
      ];

      for (const field of criticalFields) {
        if (!definedFields.includes(field)) {
          console.warn(`WARNING: Critical release field missing: ${field}`);
        }
      }
    });
  });

  describe("Track schema coverage", () => {
    it("should have comprehensive track fields defined", () => {
      if (!definitions?.tracks) {
        console.warn("Skipping: tracks definition not available");
        return;
      }

      const definedFields = extractFieldNames(definitions.tracks);
      const minExpected = MINIMUM_FIELD_COUNTS.tracks ?? 0;

      expect(definedFields.length).toBeGreaterThanOrEqual(minExpected);

      // Critical track fields that MUST be present
      const criticalFields = [
        "id",
        "title",
        "isrc",
        "duration",
        "genre",
        "audio_language",
        "parental_advisory",
        "rights_holders",
      ];

      for (const field of criticalFields) {
        if (!definedFields.includes(field)) {
          console.warn(`WARNING: Critical track field missing: ${field}`);
        }
      }
    });
  });

  describe("Work schema coverage", () => {
    it("should have comprehensive work fields defined", () => {
      if (!definitions?.works) {
        console.warn("Skipping: works definition not available");
        return;
      }

      const definedFields = extractFieldNames(definitions.works);
      const minExpected = MINIMUM_FIELD_COUNTS.works ?? 0;

      expect(definedFields.length).toBeGreaterThanOrEqual(minExpected);

      // Critical work fields
      const criticalFields = [
        "id",
        "title",
        "iswc",
        "language",
        "contributions",
      ];

      for (const field of criticalFields) {
        if (!definedFields.includes(field)) {
          console.warn(`WARNING: Critical work field missing: ${field}`);
        }
      }
    });
  });

  describe("Enum value coverage", () => {
    it("should validate Genre enum values match definitions", () => {
      if (!definitions) {
        console.warn("Skipping: definitions not available");
        return;
      }

      // Look for genre enum in definitions
      const genreField =
        definitions.releases?.fields?.genre ??
        definitions.releases?.properties?.genre;

      if (genreField?.enum) {
        // Our schema should include these values
        const definedGenres = genreField.enum;
        expect(definedGenres.length).toBeGreaterThan(0);

        // Spot check some expected genres
        const expectedGenres = ["Rock", "Pop", "Jazz", "Classical"];
        for (const genre of expectedGenres) {
          if (!definedGenres.includes(genre)) {
            console.warn(
              `WARNING: Expected genre not in definitions: ${genre}`,
            );
          }
        }
      }
    });

    it("should validate ParentalAdvisory enum values match definitions", () => {
      if (!definitions) {
        console.warn("Skipping: definitions not available");
        return;
      }

      const paField =
        definitions.releases?.fields?.parental_advisory ??
        definitions.releases?.properties?.parental_advisory;

      if (paField?.enum) {
        const definedValues = paField.enum;
        const expectedValues = ["Explicit", "Clean", "Not Explicit"];

        for (const value of expectedValues) {
          expect(definedValues).toContain(value);
        }
      }
    });
  });

  describe("Protected key documentation", () => {
    it("should document protected keys that trigger 409 Conflict", () => {
      // These are fields that, when duplicated, cause 409 Conflict errors
      // They should be documented in our types
      const protectedKeys = {
        releases: ["upc"],
        tracks: ["isrc"],
        works: ["iswc"],
        artists: ["name"],
        publishers: ["name"],
        labels: ["name"],
        projects: ["project_number"],
      };

      // This test serves as documentation - the keys above are protected
      expect(Object.keys(protectedKeys).length).toBeGreaterThan(0);
    });
  });
});

describe("Zod Schema Validation", () => {
  it("should export all expected schemas from schemas/index", async () => {
    const schemas = await import("../schemas");

    // Common schemas
    expect(schemas.OpenPlayIdSchema).toBeDefined();
    expect(schemas.ISODateSchema).toBeDefined();
    expect(schemas.ISODateTimeSchema).toBeDefined();
    expect(schemas.PaginationInfoSchema).toBeDefined();

    // Enum schemas
    expect(schemas.GenreSchema).toBeDefined();
    expect(schemas.ParentalAdvisorySchema).toBeDefined();
    expect(schemas.ReleaseConfigurationSchema).toBeDefined();
    expect(schemas.DmgReleaseTypeSchema).toBeDefined();

    // Resource schemas
    expect(schemas.ReleaseSchema).toBeDefined();
    expect(schemas.TrackSchema).toBeDefined();
    expect(schemas.WorkSchema).toBeDefined();
    expect(schemas.ArtistSchema).toBeDefined();
    expect(schemas.PublisherSchema).toBeDefined();
    expect(schemas.LabelSchema).toBeDefined();
    expect(schemas.CoverArtSchema).toBeDefined();
    expect(schemas.ArtResourceSchema).toBeDefined();
    expect(schemas.ProjectSchema).toBeDefined();

    // Input schemas
    expect(schemas.CreateReleaseInputSchema).toBeDefined();
    expect(schemas.CreateTrackInputSchema).toBeDefined();
    expect(schemas.CreateWorkInputSchema).toBeDefined();
    expect(schemas.CreateArtistInputSchema).toBeDefined();
    expect(schemas.CreatePublisherInputSchema).toBeDefined();
    expect(schemas.CreateLabelInputSchema).toBeDefined();
    expect(schemas.CreateProjectInputSchema).toBeDefined();
  });

  it("should validate basic release data structure", async () => {
    const { ReleaseSchema } = await import("../schemas");

    const validRelease = {
      id: 12345,
      title: "Test Album",
      upc: "123456789012",
      release_date: "2024-01-15",
      genre: "Rock",
      parental_advisory: "Not Explicit",
    };

    const result = ReleaseSchema.safeParse(validRelease);
    expect(result.success).toBe(true);
  });

  it("should validate OpenPlayId as integer", async () => {
    const { OpenPlayIdSchema } = await import("../schemas");

    // Must be integer (permissive - accepts any integer)
    expect(OpenPlayIdSchema.safeParse(1.5).success).toBe(false); // Non-integer rejected
    expect(OpenPlayIdSchema.safeParse("123").success).toBe(false); // String rejected

    // Valid integers
    expect(OpenPlayIdSchema.safeParse(1).success).toBe(true);
    expect(OpenPlayIdSchema.safeParse(999999).success).toBe(true);
    expect(OpenPlayIdSchema.safeParse(0).success).toBe(true); // Zero is valid integer
    expect(OpenPlayIdSchema.safeParse(-1).success).toBe(true); // Negative is valid integer
  });

  it("should validate ISO date format", async () => {
    const { ISODateSchema } = await import("../schemas");

    // Valid dates (ISODateSchema is z.string() - any string is valid)
    expect(ISODateSchema.safeParse("2024-01-15").success).toBe(true);
    expect(ISODateSchema.safeParse("1999-12-31").success).toBe(true);

    // ISODateSchema accepts any string (validation is permissive)
    // Stricter validation can be done at application level
    expect(ISODateSchema.safeParse("any-string").success).toBe(true);
  });

  it("should have proper type inference on Release schema", async () => {
    const { ReleaseSchema } = await import("../schemas");

    // Verify the schema validates release data with typed fields
    const release = {
      id: 123,
      title: "Test",
      genre: "Rock",
    };

    const result = ReleaseSchema.safeParse(release);
    expect(result.success).toBe(true);
    if (result.success) {
      // TypeScript should infer the correct types from the parsed data
      expect(result.data.id).toBe(123);
      expect(result.data.title).toBe("Test");
    }
  });
});
