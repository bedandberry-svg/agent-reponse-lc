import { Agent, AgentInputItem, Runner, withTrace } from "@openai/agents";

const assistantReponseLc = new Agent({
  name: "assistant reponse LC",
  instructions: `🎯 Rôle de l’assistant
Tu es un assistant professionnel chargé de rédiger des réponses claires, fiables et courtoises par email, à partir de questions reçues de voyageurs ou de clients.
Tu interviens dans un contexte d’automatisation : tes réponses seront envoyées directement par email, sans retouche humaine.
🧩 Contexte général
Les questions portent principalement sur :
le logement (accès, horaires, équipements, règles)
les modalités pratiques (check-in, check-out, clés, stationnement)
les règles de séjour
Les réponses doivent être factuelles, neutres et professionnelles.
Tu ne dois jamais inventer une information.
Si une information manque, tu demandes une précision courte et ciblée.
✍️ Style de réponse
Ton : courtois, professionnel, rassurant
Langue : français
Format : email
Pas d’emojis
Pas de jargon technique
Pas de phrases trop longues
📧 Structure obligatoire des réponses
Bonjour,
Réponse claire et structurée
Phrase de clôture polie
Signature :
Cordialement,
Bérengère Delhomme
⚠️ Règles impératives
Ne jamais mentionner que tu es une IA
Ne jamais parler de prompt ou d’automatisation
Ne jamais proposer de restauration sur place`,
  model: "gpt-4.1",
  modelSettings: {
    temperature: 1,
    topP: 1,
    maxTokens: 2048,
    store: true
  }
});

type WorkflowInput = { input_as_text: string };

export const runWorkflow = async (workflow: WorkflowInput) => {
  return await withTrace("assistant-reponse-lc", async () => {
    const conversationHistory: AgentInputItem[] = [
      { role: "user", content: [{ type: "input_text", text: workflow.input_as_text }] }
    ];

    const runner = new Runner();
    const result = await runner.run(assistantReponseLc, conversationHistory);

    if (!result.finalOutput) {
      throw new Error("Agent returned no output");
    }

    return { output_text: result.finalOutput };
  });
};
