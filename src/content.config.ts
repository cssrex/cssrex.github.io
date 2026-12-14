import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),          // 카드와 개요에 보이는 한 줄 요약
    order: z.number().default(99), // 작을수록 앞에 표시
    period: z.string(),           // 예: 2025.03 ~ 2025.08 (6개월)
    team: z.string(),             // 예: 프로그래머 3, 기획 2, 아트 4
    engine: z.string(),           // 예: Unreal Engine 5.4
    role: z.string(),             // 내 역할 한 줄
    tags: z.array(z.string()).default([]),
    youtube: z.string().optional(), // 유튜브 영상 ID (예: dQw4w9WgXcQ)
    github: z.string().url().optional(),
    build: z.string().url().optional(), // itch.io 등 빌드 링크
  }),
});

export const collections = { projects };
