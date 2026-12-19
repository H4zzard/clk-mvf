// EDITE AQUI: estes dados aparecem em todas as páginas do site.
const CONFIG = {
  marca: "Vendedor Oculto",
  empresa: "Inva Educação",
  cnpj: "57.691.641/0001-57",
  email: "[seu-email-de-suporte]",
  checkout: "https://pay.kiwify.com.br/9saVlQa"
};

document.querySelectorAll("[data-cfg]").forEach((el) => {
  el.textContent = CONFIG[el.dataset.cfg];
});
document.querySelectorAll("[data-email]").forEach((el) => {
  el.textContent = CONFIG.email;
  if (CONFIG.email.includes("@")) el.href = "mailto:" + CONFIG.email;
});
document.querySelectorAll("[data-checkout]").forEach((el) => {
  if (CONFIG.checkout) {
    // Mantém os parâmetros de campanha (utm etc.) no link de pagamento.
    const url = new URL(CONFIG.checkout);
    new URLSearchParams(location.search).forEach((v, k) => {
      if (k.startsWith("utm_")) url.searchParams.set(k, v);
    });
    el.href = url.href;
  } else {
    console.warn("Falta preencher CONFIG.checkout em script.js");
  }
});
document.querySelectorAll("[data-ano]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
