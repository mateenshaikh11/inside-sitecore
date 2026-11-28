// Excerpt: the Page Information UI built with Blok components
<Card style="outline" elevation="sm">
  <CardHeader>
    {renderTitle()}
    <CardDescription>
      Metadata for the page you're currently editing.
    </CardDescription>
  </CardHeader>
  <CardContent className="space-y-1">
    <InfoField label="Title" value={page.displayName} />
    <InfoField
      label="Language"
      value={
        <Badge variant="default" colorScheme="neutral">
          {page.language}
        </Badge>
      }
    />
    <InfoField
      label="Route"
      value={
        <code className="rounded bg-muted px-2 py-1 font-mono text-xs">
          {page.route}
        </code>
      }
    />
    <InfoField
      label="Path"
      value={
        <code className="break-all rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
          {page.path}
        </code>
      }
    />
    <InfoField
      label="Item ID"
      className="border-b-0"
      value={
        <div className="flex items-center gap-2">
          <code className="break-all rounded bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
            {page.id}
          </code>
          <Button variant="ghost" size="sm" onClick={copyItemId} aria-label="Copy item ID">
            <Icon path={mdiContentCopy} size="sm" />
          </Button>
          {copied && <span className="text-xs text-success-fg">Copied</span>}
        </div>
      }
    />
  </CardContent>
</Card>;
