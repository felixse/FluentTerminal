# Using Mosh with Fluent Terminal

Install a Windows build of [Mosh](https://mosh.org/) and add the folder containing `mosh.exe` to your Windows PATH. Install any helpers required by that build, such as `mosh-client.exe`. The remote host needs `mosh-server`.

Exit Fluent Terminal, including the tray app, and reopen it after changing PATH. Run `where.exe mosh.exe` in a new terminal to check the installation.

- In the SSH Connection dialog, enable **Use mosh**.
- In Quick Launch, enter `mosh user@host`. Run `mosh --help` for the options supported by your installation.

Fluent Terminal uses the first `mosh.exe` on PATH. If it cannot find one, it displays a launch error. Regular SSH connections do not require Mosh.
