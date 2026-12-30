import { python } from "./python";
import { typescript } from "./typescript";
import { golang } from "./golang";
import { nodejs } from "./nodejs";
import { springboot } from "./springboot";
import { prisma } from "./prisma";
import { redis } from "./redis";
import { sql } from "./sql";
import { nextjs } from "./nextjs";
import { angular } from "./angular";
import { docker } from "./docker";
import { kubernetes } from "./kubernetes";
import { patterns } from "./patterns";
import { dsa } from "./dsa";
import { swarch } from "./swarch";
import { compsec } from "./compsec";
import { cppds } from "./cppds";
import { sds } from "./sds";
import { network } from "./network";
import { dsde } from "./dsde";
import { softeng } from "./softeng";
import { patrec } from "./patrec";
import { statphys } from "./statphys";
import { rag } from "./rag";
import { harness } from "./harness";
import { agents } from "./agents";
import { fastapi } from "./fastapi";
import { alembic } from "./alembic";
import { pytorch } from "./pytorch";
import { ml } from "./ml";
import { dl } from "./dl";
import type { Group, Stack } from "./types";

export { problems } from "./problems";
export { sqlProblems } from "./sqlProblems";
export * from "./types";

export const stacks: Stack[] = [
  python, typescript,
  nodejs, golang, springboot, prisma, sql, redis, rag, agents, harness, fastapi, alembic,
  nextjs, angular,
  docker, kubernetes,
  patterns, dsa, ml, pytorch, dl,
  swarch, softeng, compsec, cppds, sds, network, dsde, patrec, statphys,
];

export const groups: Group[] = ["course", "language", "backend", "frontend", "devops", "fundamentals"];

export const getStack = (id: string) => stacks.find((s) => s.id === id);
