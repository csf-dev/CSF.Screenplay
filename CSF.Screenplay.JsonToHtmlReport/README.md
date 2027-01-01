# CSF.Screenplay.JsonToHtmlReport.Tool

**CSF.Screenplay.JsonToHtmlReport.Tool** is a .NET **tool** package which converts a JSON-format [Screenplay Report] into a human-readable, interactive HTML page.
This is particularly useful if you wish to share the results of your Screenplay Performances with developers and non-developers alike.
_This package is supported only for modern .NET runtimes_.

Install this package like so:

```txt
dotnet tool install --global screenplay-jsontohtml
```

You may then use it as [a **dotnet tool**]:

```txt
screenplay-jsontohtml --ReportPath "path\to\the\JSON\report\file.json"
```

[Screenplay Report]: https://csf-dev.github.io/CSF.Screenplay/docs/GettingReports.html
[a **dotnet tool**]: https://learn.microsoft.com/en-us/dotnet/core/tools/global-tools

## Non-tool usage

If you wish to consume the JSON to HTML report conversion logic without using it as a .NET tool then use the package **CSF.Screenplay.JsonToHtmlReport** instead.
That package includes the same logic, but packaged as regular libraries (and a manually-usable executable for .NET Framework 4.6.2+).
