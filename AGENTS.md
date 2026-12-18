# Windows terminal

Use Command Prompt (cmd.exe) for project commands on Windows.
If the host only provides PowerShell, invoke cmd.exe explicitly, e.g.
`cmd.exe /d /c "npm.cmd run build"`. Use npm.cmd and npx.cmd to avoid
PowerShell script execution policy errors. Keep the system execution
policy unchanged.
