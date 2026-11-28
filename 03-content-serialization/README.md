# SitecoreAI Content Serialization: A Practical Step-by-Step Guide

Companion code for the Inside Sitecore post **[SitecoreAI Content Serialization: A Practical Step-by-Step Guide](https://insidesitecore.wordpress.com/2026/10/05/sitecoreai-content-serialization-a-practical-step-by-step-guide/)** (October 5, 2026).

Sitecore Content Serialization (SCS) setup for SitecoreAI: plugins, a module definition, pull, validate, push and deployment.

## Files

- `serialization-commands.ps1`: the CLI commands, step by step
- `sitecore.json`: module discovery
- `authoring/items/MySite.module.json`: an example module for templates and placeholder settings
- `xmcloud.build.excerpt.jsonc`: `deployItems` and `postActions` for deploying serialized items

> These are the snippets used in the post, organised by where they live in a project. Excerpts (marked in the first line of the file) are meant to be merged into your existing files rather than run on their own. Read the post for the full context.
