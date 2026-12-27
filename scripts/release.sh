#!/usr/bin/env bash
# Publica la versión de package.json: compila y crea el tag vX.Y.Z con `dist/` dentro.
#
# `dist/` va solo en el tag, no en la rama: así no se desincroniza de `src/`, y quien instala
# con `github:mataqque/sidebar#vX.Y.Z` lo recibe ya compilado. Sin él, yarn v1 compila el
# paquete con un `yarn install` anidado que choca con el principal en la caché.
set -euo pipefail
cd "$(dirname "$0")/.."

fail() { echo "✖ $1" >&2; exit 1; }

repo="$PWD"
tag="v$(node -p "require('./package.json').version")"
[ -z "$(git status --porcelain)" ] || fail "Hay cambios sin commitear: el tag no coincidiría con el código."
git rev-parse -q --verify "refs/tags/$tag" >/dev/null && fail "$tag ya existe. Sube la versión en package.json."
[ -d node_modules ] || fail "Falta node_modules: ejecuta yarn install."

# En una copia aparte: compilar aquí vacía `dist/` y rompe la app que lo tenga enlazado.
copy="$(mktemp -d)/sidebar"
trap 'git -C "$repo" worktree remove --force "$copy"; rmdir "$(dirname "$copy")"' EXIT
git worktree add -q --detach "$copy" HEAD
ln -s "$repo/node_modules" "$copy/node_modules"
cd "$copy"

yarn -s build
for file in index.js index.mjs index.d.ts adapters/next.js styles/tokens.css; do
	[ -f "dist/$file" ] || fail "La compilación no dejó dist/$file."
done

git add -f dist
git commit -q --no-verify -m "release: $tag, con dist/ compilado"
git tag "$tag"

echo "✔ $tag creado. Para publicarlo: git push origin $tag"
