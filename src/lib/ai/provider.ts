/** Server-side provider contract. Never import into a client component.
 * Adapters must enforce routing, approved data policy, timeout, model allowlist and audit before real use.
 */
export type AIRequest={system:string;prompt:string;model:string;classification:'public'|'internal'|'sensitive'};
export type AIResponse={text:string;provider:string;model:string;demo:boolean};
export interface AIProvider{readonly id:string;generate(request:AIRequest):Promise<AIResponse>}
export class DemoProvider implements AIProvider{readonly id='demo';async generate(request:AIRequest):Promise<AIResponse>{return {text:'Синтетическая демонстрация: подготовлен шаблон черновика для проверки человеком. Внешний inference не выполнялся.',provider:this.id,model:request.model,demo:true}}}
export type ProviderName='openai'|'anthropic'|'gemini'|'gigachat'|'yandex'|'local'|'openai-compatible';
export type ProviderRegistry=Partial<Record<ProviderName,AIProvider>>;
export function resolveProvider(registry:ProviderRegistry,name:ProviderName,approved:boolean):AIProvider{if(!approved)throw new Error('Provider and data route must be approved');const provider=registry[name];if(!provider)throw new Error('Provider adapter not configured');return provider}
