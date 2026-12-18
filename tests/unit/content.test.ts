import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { projectSchema } from "@/lib/content";

const dir = path.join(process.cwd(), "content", "projets");

describe("études de cas", () => {
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"))) {
    it(`${file} a un en-tête valide`, () => {
      const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      expect(projectSchema.safeParse(data).success).toBe(true);
    });
  }

  it("refuse une fiche sans stack", () => {
    expect(projectSchema.safeParse({ titre: "x" }).success).toBe(false);
  });
});
