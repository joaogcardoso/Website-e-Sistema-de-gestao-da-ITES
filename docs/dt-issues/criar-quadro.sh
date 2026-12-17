#!/usr/bin/env bash
# Cria rótulos, Issues e o quadro GitHub Projects das dívidas técnicas
# e preenche a coluna "Tarefa Kanban" de docs/technical-debt.md.
#
# Requisitos: GitHub CLI autenticado com escopo de projetos:
#   gh auth login
#   gh auth refresh -s project
#
# Uso (na raiz do repositório):
#   bash docs/dt-issues/criar-quadro.sh            # executa
#   DRY_RUN=1 bash docs/dt-issues/criar-quadro.sh  # só mostra os comandos
#
# Variáveis opcionais:
#   REPO           dono/repositório (padrão: kauafiuza/Website-e-Sistema-de-gestao-da-ITES)
#   OWNER          dono do Project (padrão: dono do REPO)
#   PROJECT_TITLE  título do quadro (padrão: "Dívidas Técnicas — ITES")
#   WIKI_URL       página da Wiki (padrão: docs/technical-debt.md no GitHub)
#   EM_ANDAMENTO   IDs a colocar em "Em andamento", ex.: "DT-01 DT-02"
#
# O script pode ser executado de novo: Issues com o mesmo [DT-XX] não são duplicadas.

set -euo pipefail

REPO="${REPO:-kauafiuza/Website-e-Sistema-de-gestao-da-ITES}"
OWNER="${OWNER:-${REPO%%/*}}"
PROJECT_TITLE="${PROJECT_TITLE:-Dívidas Técnicas — ITES}"
REPO_URL="https://github.com/${REPO}"
WIKI_URL="${WIKI_URL:-${REPO_URL}/blob/main/docs/technical-debt.md}"
EM_ANDAMENTO="${EM_ANDAMENTO:-}"
DRY_RUN="${DRY_RUN:-0}"

COL_PENDENTE="Backlog/Pendente"
COL_ANDAMENTO="Em andamento"
COL_TRATADA="Tratada/Paga"

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT="$(cd "$DIR/../.." && pwd)"
DT_PAGE="$ROOT/docs/technical-debt.md"

run() {
  if [[ "$DRY_RUN" == "1" ]]; then
    { printf '[dry-run]'; printf ' %q' "$@"; echo; } >&2
  else
    "$@"
  fi
}

command -v gh >/dev/null || { echo "Instale o GitHub CLI (gh)." >&2; exit 1; }

# ---------------------------------------------------------------- rótulos
echo "==> Rótulos"
labels=(
  "divida-tecnica|5319e7|Dívida técnica registrada na página de Dívidas Técnicas"
  "DT-código|d73a4a|Dívida técnica no código da aplicação"
  "DT-testes|fbca04|Dívida técnica de testes ou cobertura"
  "DT-banco|0e8a16|Dívida técnica de banco de dados e modelagem"
  "DT-documentação|0075ca|Dívida técnica de documentação"
  "DT-infraestrutura|006b75|Dívida técnica de implantação e operação"
  "DT-processo|c5def5|Dívida técnica de processo e CI"
)
for l in "${labels[@]}"; do
  IFS='|' read -r name color desc <<<"$l"
  run gh label create "$name" --repo "$REPO" --color "$color" --description "$desc" --force
done

# ---------------------------------------------------------------- projeto
echo "==> Projeto \"$PROJECT_TITLE\""
if [[ "$DRY_RUN" == "1" ]]; then
  PROJECT_NUMBER=0; PROJECT_ID=DRY; STATUS_FIELD_ID=DRY
else
  PROJECT_NUMBER="$(gh project list --owner "$OWNER" --limit 100 --format json \
    --jq ".projects[] | select(.title == \"$PROJECT_TITLE\") | .number" | head -n1)"
  if [[ -z "$PROJECT_NUMBER" ]]; then
    PROJECT_NUMBER="$(gh project create --owner "$OWNER" --title "$PROJECT_TITLE" --format json --jq .number)"
    echo "    criado: #$PROJECT_NUMBER"
  fi
  gh project link "$PROJECT_NUMBER" --owner "$OWNER" --repo "$REPO" >/dev/null 2>&1 || true
  PROJECT_ID="$(gh project view "$PROJECT_NUMBER" --owner "$OWNER" --format json --jq .id)"
  STATUS_FIELD_ID="$(gh project field-list "$PROJECT_NUMBER" --owner "$OWNER" --format json \
    --jq '.fields[] | select(.name == "Status") | .id')"

  # Garante as três colunas no campo Status.
  have="$(gh project field-list "$PROJECT_NUMBER" --owner "$OWNER" --format json \
    --jq '.fields[] | select(.name == "Status") | .options[].name' | sort | tr '\n' '|')"
  want="$(printf '%s\n' "$COL_ANDAMENTO" "$COL_PENDENTE" "$COL_TRATADA" | sort | tr '\n' '|')"
  if [[ "$have" != "$want" ]]; then
    echo "    configurando colunas: $COL_PENDENTE | $COL_ANDAMENTO | $COL_TRATADA"
    if ! gh api graphql -f query='
      mutation($field: ID!) {
        updateProjectV2Field(input: {
          fieldId: $field,
          singleSelectOptions: [
            {name: "Backlog/Pendente", color: GRAY,   description: "Dívida registrada, ainda não iniciada"},
            {name: "Em andamento",     color: YELLOW, description: "Dívida sendo tratada"},
            {name: "Tratada/Paga",     color: GREEN,  description: "Tratamento comprovado por evidência"}
          ]
        }) { projectV2Field { ... on ProjectV2SingleSelectField { id } } }
      }' -f field="$STATUS_FIELD_ID" >/dev/null; then
      echo "!! Não foi possível renomear as colunas pela API." >&2
      echo "   Abra o quadro > campo Status e renomeie as opções para:" >&2
      echo "   \"$COL_PENDENTE\", \"$COL_ANDAMENTO\" e \"$COL_TRATADA\". Depois execute o script novamente." >&2
      exit 1
    fi
  fi
fi

option_id() {
  [[ "$DRY_RUN" == "1" ]] && { echo DRY; return; }
  gh project field-list "$PROJECT_NUMBER" --owner "$OWNER" --format json \
    --jq ".fields[] | select(.name == \"Status\") | .options[] | select(.name == \"$1\") | .id"
}
OPT_PENDENTE="$(option_id "$COL_PENDENTE")"
OPT_ANDAMENTO="$(option_id "$COL_ANDAMENTO")"
OPT_TRATADA="$(option_id "$COL_TRATADA")"

# ---------------------------------------------------------------- issues
echo "==> Issues"
while IFS=$'\t' read -r id situacao rotulos titulo; do
  [[ -z "$id" || "$id" == \#* ]] && continue
  full_title="[$id] $titulo"
  body="$(sed -e "s#{{REPO_URL}}#${REPO_URL}#g" -e "s#{{WIKI_URL}}#${WIKI_URL}#g" "$DIR/$id.md")"

  url=""
  if [[ "$DRY_RUN" != "1" ]]; then
    url="$(gh issue list --repo "$REPO" --state all --limit 200 --json title,url \
      --jq ".[] | select(.title | startswith(\"[$id]\")) | .url" | head -n1)"
  fi
  if [[ -z "$url" ]]; then
    if [[ "$DRY_RUN" == "1" ]]; then
      run gh issue create --repo "$REPO" --title "$full_title" --label "divida-tecnica,$rotulos" --body "(conteúdo de $id.md)"
      url="${REPO_URL}/issues/0"
    else
      url="$(gh issue create --repo "$REPO" --title "$full_title" \
        --label "divida-tecnica,$rotulos" --body "$body")"
    fi
    echo "    $id criada: $url"
  else
    echo "    $id já existe: $url"
  fi

  # Coluna
  col_opt="$OPT_PENDENTE"
  [[ " $EM_ANDAMENTO " == *" $id "* ]] && col_opt="$OPT_ANDAMENTO"
  [[ "$situacao" == "tratada" ]] && col_opt="$OPT_TRATADA"

  if [[ "$DRY_RUN" == "1" ]]; then
    run gh project item-add "$PROJECT_NUMBER" --owner "$OWNER" --url "$url"
    run gh project item-edit --id ITEM --project-id "$PROJECT_ID" --field-id "$STATUS_FIELD_ID" --single-select-option-id "$col_opt"
  else
    item_id="$(gh project item-add "$PROJECT_NUMBER" --owner "$OWNER" --url "$url" --format json --jq .id)"
    gh project item-edit --id "$item_id" --project-id "$PROJECT_ID" \
      --field-id "$STATUS_FIELD_ID" --single-select-option-id "$col_opt" >/dev/null
  fi

  # Dívidas tratadas ficam fechadas
  if [[ "$situacao" == "tratada" && "$DRY_RUN" != "1" ]]; then
    state="$(gh issue view "$url" --json state --jq .state)"
    if [[ "$state" == "OPEN" ]]; then
      gh issue close "$url" --reason completed \
        --comment "Tratamento comprovado (ver evidências na descrição). O trabalho restante segue na DT-09." >/dev/null
    fi
  fi

  # Vincula a Issue na página de Dívidas Técnicas (Wiki versionada)
  num="${url##*/}"
  if [[ -f "$DT_PAGE" && "$DRY_RUN" != "1" ]]; then
    sed -i "/^| ${id} |/ s#| A criar pela Pessoa B |\$#| [\\#${num}](${url}) |#" "$DT_PAGE"
  fi
done < "$DIR/issues.tsv"

echo
echo "Pronto. Quadro: https://github.com/users/${OWNER}/projects/${PROJECT_NUMBER} (ou /orgs/${OWNER}/... se for organização)"
echo "Revise docs/technical-debt.md e faça o commit dos links:"
echo "  git add docs/technical-debt.md && git commit -m \"docs: vincula issues das dívidas técnicas\""
