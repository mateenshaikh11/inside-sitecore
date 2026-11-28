# Step 1: Check the existing project configuration
dotnet sitecore --version
dotnet sitecore ser info

# Step 2: Configure the serialization plugins
dotnet sitecore plugin add -n Sitecore.DevEx.Extensibility.Serialization
dotnet sitecore plugin add -n Sitecore.DevEx.Extensibility.XMCloud

# Step 4: Connect to the SitecoreAI environment
dotnet sitecore cloud login
dotnet sitecore cloud environment list --project-id <project-id>
dotnet sitecore cloud environment connect --environment-id <environment-id> --allow-write

# Step 5: Check which items will be included
dotnet sitecore ser info
dotnet sitecore ser explain --path "/sitecore/templates/Project/MySite"

# Step 6: Pull items from SitecoreAI
dotnet sitecore ser pull -n <environment-name>

# Step 8: Validate the serialization tree
dotnet sitecore ser validate

# Step 9: Push items to the target environment
dotnet sitecore ser push -n <target-environment-name>
