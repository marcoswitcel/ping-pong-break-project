#!/usr/bin/bash

# version number
TODAY=$(date '+%Y.%m.%d')
COMMIT_COUNT=$(git rev-list --count HEAD --since="midnight today")
VERSION="$TODAY-$COMMIT_COUNT"

echo "echo -e \"/* Gerado automaticamente */\nexport const version = \\\"$VERSION\\\";\" > src/version.generated.ts"
echo -e "/* Gerado automaticamente */\nexport const version = \"$VERSION\";" > src/version.generated.ts

if [[ "$1" == "--commit-and-push" ]]; then
  echo "git add src/version.generated.ts"
  git add src/version.generated.ts
  echo "commit -m \"generated version...\""
  git commit -m "generated version..."
  echo "git push"
  git push
fi
