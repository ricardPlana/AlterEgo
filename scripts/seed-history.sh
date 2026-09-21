#!/usr/bin/env bash
# Reconstruye el historial de la demo: un commit de estructura y un commit por informe ya "publicado".
# Los commits llevan TU identidad de git (user.name / user.email) y fechas de la semana del 21 al 24 de septiembre.
set -euo pipefail
cd "$(dirname "$0")/.."

if [ -d .git ]; then
  echo "Ya hay un repositorio git en esta carpeta. Bórralo (rm -rf .git) si quieres regenerar el historial." >&2
  exit 1
fi

git init -q -b main
git add . ':!knowledge'
GIT_AUTHOR_DATE="2026-09-21T09:00:00+02:00" GIT_COMMITTER_DATE="2026-09-21T09:00:00+02:00" \
  git commit -q -m "chore: estructura inicial del repositorio de conocimiento"

publish() { # <fecha del informe> <fecha del commit>
  git add knowledge/*/*/"$1"-*.md
  GIT_AUTHOR_DATE="$2T07:10:00+02:00" GIT_COMMITTER_DATE="$2T07:10:00+02:00" \
    git commit -q -m "kb: informes del $1 (revisados y publicados)"
}
publish 2026-09-21 2026-09-22
publish 2026-09-22 2026-09-23
publish 2026-09-23 2026-09-24
publish 2026-09-24 2026-09-25

git tag demo-baseline
git log --oneline
echo
echo "Listo. Crea el repositorio vacío en GitHub y ejecuta:"
echo "  git remote add origin <url>  &&  git push -u origin main --tags"
