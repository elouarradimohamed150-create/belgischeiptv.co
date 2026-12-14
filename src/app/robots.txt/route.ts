// robots.txt escrito à mão para incluir Content-Signal (contentsignals.org),
// que o MetadataRoute.Robots do Next.js não suporta. Texto igual ao robots.ts
// anterior + uma linha Content-Signal por grupo. Política do dono:
// pesquisa, respostas de IA e treino permitidos.
const body = `User-Agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /_next/
Disallow: /api/

User-Agent: GPTBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: OAI-SearchBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: ChatGPT-User
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: ClaudeBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Claude-Web
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: anthropic-ai
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: PerplexityBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Perplexity-User
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Google-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Applebot-Extended
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Amazonbot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: Bytespider
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: CCBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: cohere-ai
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: DuckAssistBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: meta-externalagent
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

User-Agent: YouBot
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Host: https://belgischeiptv.co
Sitemap: https://belgischeiptv.co/sitemap.xml
`;

const headers = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "public, max-age=0, s-maxage=3600",
};

export function GET() {
  return new Response(body, { headers });
}

export function HEAD() {
  return new Response(null, { headers });
}
