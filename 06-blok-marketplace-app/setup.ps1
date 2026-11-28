# Step 1: Clone the Marketplace starter
git clone https://github.com/Sitecore/marketplace-starter.git
cd marketplace-starter

# Step 4: Initialize Blok
npx shadcn@latest init

# Step 5: Add individual Blok components
npx shadcn@latest add https://blok.sitecore.com/r/button.json
npx shadcn@latest add https://blok.sitecore.com/r/card.json
npx shadcn@latest add https://blok.sitecore.com/r/badge.json
npx shadcn@latest add https://blok.sitecore.com/r/icon.json

# ...or add the full Blok component set
npx shadcn@latest add https://blok.sitecore.com/r/blok-components.json
