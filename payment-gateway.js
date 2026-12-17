window.MaisonPayments={
  async providers(){
    const db=window.maisonSupabase;if(!db)return[];
    const r=await db.from('payment_providers').select('provider,enabled,mode,public_config').order('provider');
    return r.error?[]:(r.data||[]);
  },
  async render(target){
    const el=typeof target==='string'?document.querySelector(target):target;if(!el)return;
    const names={mercado_pago:'Mercado Pago',abacatepay:'AbacatePay',shopify:'Shopify'};
    const rows=await this.providers();
    el.innerHTML=rows.length?rows.map(x=>`<div class="payment-provider"><strong>${names[x.provider]||x.provider}</strong><span>${x.enabled&&x.mode!=='not_configured'?'Disponível após ativação do backend':'Preparação pendente'}</span></div>`).join(''):'Pagamento será configurado no backend.';
  }
};
document.addEventListener('DOMContentLoaded',()=>window.MaisonPayments?.render('#paymentProviders'));
