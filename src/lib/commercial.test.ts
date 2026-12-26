import { describe, expect, it } from "vitest";
import {
  CONTACT,
  PLANS,
  SOLUTIONS,
  formatBRL,
  whatsappUrl,
} from "@/data/commercial";
import { projects } from "@/data/projects";

describe("dados comerciais", () => {
  it("mantém os quatro planos e os valores iniciais centralizados", () => {
    expect(PLANS.map((plan) => plan.setupPrice)).toEqual([790, 1200, 2500, 4500]);
    expect(PLANS.map((plan) => plan.monthlyPrice)).toEqual([99, 149, 299, 499]);
  });

  it("aponta cada exemplo de solução para um projeto existente", () => {
    const projectIds = new Set(projects.map((project) => project.id));

    for (const solution of SOLUTIONS) {
      for (const projectId of solution.projectIds) {
        expect(projectIds.has(projectId), `${solution.id}: ${projectId}`).toBe(true);
      }
    }
  });

  it("formata os preços em reais sem casas decimais", () => {
    expect(formatBRL(1200)).toContain("1.200");
    expect(formatBRL(4500)).toContain("4.500");
  });

  it("preserva o WhatsApp existente e codifica a mensagem", () => {
    const message = "Olá, Murilo! Quero um site.";
    const url = whatsappUrl(message);

    expect(CONTACT.whatsappNumber).toBe("5518998133524");
    expect(url.startsWith(`https://wa.me/${CONTACT.whatsappNumber}?text=`)).toBe(true);
    expect(url).toContain(encodeURIComponent(message));
    expect(url).not.toContain(" ");
  });
});
