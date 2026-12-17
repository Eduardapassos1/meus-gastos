/**
 * Meus gastos — ligação com a Planilha Google
 * 1) Troque a CHAVE abaixo por uma senha só sua (letras e números).
 * 2) Implantar > Nova implantação > App da Web
 *    Executar como: Eu | Quem pode acessar: Qualquer pessoa
 * 3) Copie o link que termina em /exec e cole no app, aba Planilha, junto com a chave.
 */
const CHAVE = 'troque-esta-chave';
const ABA = 'Lançamentos';
const ABA_CFG = 'Configuração';
const CAB = ['Data', 'Tipo', 'Descrição', 'Categoria', 'Pagamento', 'Valor', 'Parcela', 'Pago', 'ID', 'Grupo', 'cat', 'natureza', 'ts'];

function doGet(e) {
  if ((e.parameter.key || '') !== CHAVE) return json_({ ok: false, erro: 'chave inválida' });
  return json_({ ok: true, tx: ler_(), cfg: lerCfg_() });
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if ((d.key || '') !== CHAVE) return json_({ ok: false, erro: 'chave inválida' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    escrever_(d.tx || []);
    aba_(ABA_CFG).getRange('A1').setValue(JSON.stringify(d.cfg || { budgets: {} }));
  } finally { lock.releaseLock(); }
  return json_({ ok: true, n: (d.tx || []).length });
}

function escrever_(tx) {
  const sh = aba_(ABA);
  tx.sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const linhas = tx.map(t => {
    const [y, m, dd] = String(t.date).split('-').map(Number);
    const fixo = t.k === 'fixo' || (!t.k && t.g);
    return [new Date(y, m - 1, dd), t.type === 'in' ? 'Entrada' : fixo ? 'Fixo' : 'Dia a dia', t.desc || '', t.catNome || t.cat || '',
      t.pay || '', t.type === 'in' ? Number(t.v) : -Number(t.v), t.p || '', fixo ? (t.paid ? 'Sim' : 'Não') : '',
      t.id, t.g || '', t.cat || '', t.k || '', t.ts || ''];
  });
  sh.clearContents();
  sh.getRange(1, 1, 1, CAB.length).setValues([CAB]).setFontWeight('bold').setBackground('#fcdbe8');
  if (linhas.length) {
    sh.getRange(2, 1, linhas.length, CAB.length).setValues(linhas);
    sh.getRange(2, 1, linhas.length, 1).setNumberFormat('dd/mm/yyyy');
    sh.getRange(2, 6, linhas.length, 1).setNumberFormat('"R$" #,##0.00;-"R$" #,##0.00');
  }
  sh.setFrozenRows(1);
  sh.hideColumns(10, 4);
}

function ler_() {
  const sh = aba_(ABA), n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, CAB.length).getValues().filter(r => r[8]).map(r => {
    const d = r[0] instanceof Date ? r[0] : new Date(r[0]);
    const ds = Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const t = { id: String(r[8]), date: ds, type: r[1] === 'Entrada' ? 'in' : 'out', desc: String(r[2]), pay: String(r[4]),
      v: Math.abs(Number(r[5])), p: String(r[6]), paid: r[7] === 'Sim', cat: String(r[10] || 'outros'), k: String(r[11] || (r[1] === 'Fixo' ? 'fixo' : 'dia')), ts: Number(r[12]) || 0 };
    if (r[9]) t.g = String(r[9]);
    return t;
  });
}

function lerCfg_() {
  try { return JSON.parse(aba_(ABA_CFG).getRange('A1').getValue() || '{}'); } catch (e) { return {}; }
}

function aba_(nome) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(nome) || ss.insertSheet(nome);
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
