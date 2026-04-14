import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy-key");

export const aiModel = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function generatePipeline(projectType: string, requirements: string) {
  const prompt = `Generate a CI/CD pipeline for a ${projectType} project with the following requirements: ${requirements}. Return only the YAML code.`;
  const result = await aiModel.generateContent(prompt);
  return result.response.text();
}

export async function generateK8sConfig(serviceName: string, requirements: string) {
  const prompt = `Generate Kubernetes Deployment, Service, and Ingress YAML for a service named ${serviceName} with these requirements: ${requirements}. Return only the YAML code.`;
  const result = await aiModel.generateContent(prompt);
  return result.response.text();
}

export async function analyzeLogs(logs: string) {
  const prompt = `Analyze the following logs for anomalies and provide a Root Cause Analysis (RCA): \n\n${logs}`;
  const result = await aiModel.generateContent(prompt);
  return result.response.text();
}
