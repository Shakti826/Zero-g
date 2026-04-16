import { CleanupData } from './types';

export const CLEANUP_DATA: CleanupData = {
  issues: [
    {
      id: 'slow-boot',
      label: 'Slow System Startup',
      solutions: {
        Windows: {
          id: 'win-boot',
          title: 'Optimize Startup Apps',
          description: 'Disable non-essential startup applications to decrease boot time.',
          command: 'Get-CimInstance Win32_StartupCommand | Select-Object Name, Command, Location, User',
          checklist: [
            'Open Task Manager (Ctrl+Shift+Esc)',
            'Navigate to the "Startup" tab',
            'Right-click and "Disable" high-impact apps you don\'t need immediately'
          ]
        },
        Mac: {
          id: 'mac-boot',
          title: 'Clean Launch Agents',
          description: 'Remove unnecessary background processes that start with your Mac.',
          command: 'ls ~/Library/LaunchAgents /Library/LaunchAgents /Library/LaunchDaemons',
          checklist: [
            'Open System Settings > General > Login Items',
            'Remove apps from "Open at Login"',
            'Toggle off unnecessary background tasks in "Allow in Background"'
          ]
        }
      }
    },
    {
      id: 'disk-space',
      label: 'Low Disk Space',
      solutions: {
        Windows: {
          id: 'win-disk',
          title: 'Purge Temporary Files',
          description: 'Safely remove system temporary files and update caches.',
          command: 'Remove-Item -Path "$env:TEMP\\*" -Recurse -Force -ErrorAction SilentlyContinue',
          checklist: [
            'Run "Disk Cleanup" as Administrator',
            'Select "Clean up system files"',
            'Check "Temporary files" and "Windows Update Cleanup"'
          ]
        },
        Mac: {
          id: 'mac-disk',
          title: 'Clear System Caches',
          description: 'Clear application and system caches to reclaim gigabytes of space.',
          command: 'du -sh ~/Library/Caches/* | sort -rh | head -n 10',
          checklist: [
            'Open Finder, press Cmd+Shift+G',
            'Go to ~/Library/Caches',
            'Delete folders for apps you no longer use'
          ]
        }
      }
    },
    {
      id: 'bloatware',
      label: 'System Bloatware',
      solutions: {
        Windows: {
          id: 'win-bloat',
          title: 'Remove Pre-installed Apps',
          description: 'Uninstall Windows 10/11 apps that come pre-installed but are rarely used.',
          command: 'Get-AppxPackage *MicrosoftSolitaireCollection* | Remove-AppxPackage',
          checklist: [
            'Open Settings > Apps > Installed Apps',
            'Search for "Xbox", "News", or "Weather"',
            'Uninstall items that allow it'
          ]
        },
        Mac: {
          id: 'mac-bloat',
          title: 'Identify Large Unused Apps',
          description: 'Find applications that are taking up space but haven\'t been opened in months.',
          command: 'find /Applications -name "*.app" -maxdepth 2 -not -path "*/.*"',
          checklist: [
            'Open "About This Mac" > Storage > Manage',
            'Click "Applications" in the sidebar',
            'Sort by "Last Accessed" and delete old apps'
          ]
        }
      }
    },
    {
      id: 'privacy',
      label: 'Privacy & Telemetry',
      solutions: {
        Windows: {
          id: 'win-privacy',
          title: 'Disable Data Collection',
          description: 'Turn off background telemetry and diagnostic data sharing with Microsoft.',
          command: 'Set-ItemProperty -Path "HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" -Name "AllowTelemetry" -Value 0',
          checklist: [
            'Open Settings > Privacy & Security',
            'Go to "Diagnostics & feedback"',
            'Toggle off "Send optional diagnostic data"'
          ]
        },
        Mac: {
          id: 'mac-privacy',
          title: 'Review System Permissions',
          description: 'Audit which applications have access to your camera, microphone, and location.',
          command: 'tccutil reset All',
          checklist: [
            'Open System Settings > Privacy & Security',
            'Review "Location Services", "Camera", and "Microphone"',
            'Revoke access for apps that don\'t strictly need it'
          ]
        }
      }
    },
    {
      id: 'network',
      label: 'Unstable Network',
      solutions: {
        Windows: {
          id: 'win-network',
          title: 'Reset Network Stack',
          description: 'Flush DNS cache and reset Winsock to fix connectivity issues.',
          command: 'ipconfig /flushdns; netsh winsock reset; netsh int ip reset',
          checklist: [
            'Open PowerShell as Administrator',
            'Run the provided command',
            'Restart your computer to apply changes'
          ]
        },
        Mac: {
          id: 'mac-network',
          title: 'Flush DNS Cache',
          description: 'Clear the local DNS resolver cache to resolve website loading errors.',
          command: 'sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder',
          checklist: [
            'Open Terminal',
            'Paste the command and enter your password',
            'Test your connection in a private browser window'
          ]
        }
      }
    },
    {
      id: 'battery-health',
      label: 'Battery Anxiety',
      solutions: {
        Windows: {
          id: 'win-battery',
          title: 'Generate Battery Report',
          description: 'Get a detailed HTML report of your battery life, capacity, and health history.',
          command: 'powercfg /batteryreport /output "$env:USERPROFILE\\Desktop\\battery-report.html"',
          checklist: [
            'Run the command in PowerShell',
            'Go to your Desktop',
            'Open "battery-report.html" to see your battery\'s actual health'
          ]
        },
        Mac: {
          id: 'mac-battery',
          title: 'Check Cycle Count',
          description: 'View your battery\'s charge cycles and condition status.',
          command: 'system_profiler SPPowerDataType | grep -A 10 "Health Information"',
          checklist: [
            'Open Terminal and run the command',
            'Look for "Cycle Count" (Typical limit is 1000)',
            'Check "Condition" - it should say "Normal"'
          ]
        }
      }
    },
    {
      id: 'hardware-health',
      label: 'Hardware Health Check',
      solutions: {
        Windows: {
          id: 'win-hardware',
          title: 'Check Disk & RAM Health',
          description: 'Verify if your physical drive or memory modules are failing.',
          command: 'Get-PhysicalDisk | Get-StorageReliabilityCounter | Select-Object DeviceId, Wear, ReadErrorsTotal',
          checklist: [
            'Run the command to see disk wear levels',
            'To check RAM: Search "Windows Memory Diagnostic" in Start',
            'Schedule a restart to run the full memory test'
          ]
        },
        Mac: {
          id: 'mac-hardware',
          title: 'S.M.A.R.T. Status Check',
          description: 'Check the self-monitoring status of your internal SSD.',
          command: 'diskutil info / | grep SMART',
          checklist: [
            'Run the command in Terminal',
            'If it says "Verified", your drive is healthy',
            'If it says "Failing", back up immediately'
          ]
        }
      }
    },
    {
      id: 'hidden-files',
      label: 'Hidden Space Hogs',
      solutions: {
        Windows: {
          id: 'win-hidden',
          title: 'Find Massive Files',
          description: 'Locate files larger than 1GB that are hiding in your system folders.',
          command: 'Get-ChildItem -Path C:\\ -Recurse -ErrorAction SilentlyContinue | Where-Object { $_.Length -gt 1GB } | Sort-Object Length -Descending | Select-Object FullName, @{Name="GB";Expression={$_.Length / 1GB}} -First 10',
          checklist: [
            'Run the command (it may take a minute to scan)',
            'Review the list of 10 largest files',
            'Manually delete or move files you no longer need'
          ]
        },
        Mac: {
          id: 'mac-hidden',
          title: 'Locate Large Files',
          description: 'Scan your home directory for files over 1GB.',
          command: 'find ~ -type f -size +1G -exec du -h {} + | sort -rh | head -n 10',
          checklist: [
            'Run the command in Terminal',
            'Wait for the scan to complete',
            'Identify large downloads or old screen recordings'
          ]
        }
      }
    },
    {
      id: 'browser-bloat',
      label: 'Browser Sluggishness',
      solutions: {
        Windows: {
          id: 'win-browser',
          title: 'Clear Browser Profiles',
          description: 'Remove bloated cache and temporary data from Chrome, Edge, and Firefox.',
          command: 'Get-ChildItem -Path "$env:LOCALAPPDATA\\Google\\Chrome\\User Data\\Default\\Cache" -Recurse | Remove-Item -Force',
          checklist: [
            'Close all open browsers',
            'Run the command to purge Chrome cache',
            'Restart browser for a fresh experience'
          ]
        },
        Mac: {
          id: 'mac-browser',
          title: 'Purge Safari & Chrome Cache',
          description: 'Clear deep-seated browser caches on macOS.',
          command: 'rm -rf ~/Library/Caches/com.apple.Safari; rm -rf ~/Library/Application\\ Support/Google/Chrome/Default/Application\\ Cache',
          checklist: [
            'Quit Safari and Chrome',
            'Run the command in Terminal',
            'Re-open browsers to see performance gains'
          ]
        }
      }
    },
    {
      id: 'update-errors',
      label: 'Stuck System Updates',
      solutions: {
        Windows: {
          id: 'win-update',
          title: 'Reset Windows Update',
          description: 'Clear the update download folder to fix stuck or failing updates.',
          command: 'net stop wuauserv; Remove-Item -Path C:\\Windows\\SoftwareDistribution\\Download\\* -Recurse -Force; net start wuauserv',
          checklist: [
            'Open PowerShell as Administrator',
            'Run the command to reset the update service',
            'Check for updates again in Settings'
          ]
        },
        Mac: {
          id: 'mac-update',
          title: 'Reset Software Update',
          description: 'Clear the software update download cache on macOS.',
          command: 'sudo rm -rf /Library/Updates/*',
          checklist: [
            'Open Terminal',
            'Run the command with sudo',
            'Open System Settings > Software Update to retry'
          ]
        }
      }
    },
    {
      id: 'print-spooler',
      label: 'Printer Not Responding',
      solutions: {
        Windows: {
          id: 'win-print',
          title: 'Reset Print Spooler',
          description: 'Clear the print queue and restart the spooler service.',
          command: 'net stop spooler; del /Q /F /S "%systemroot%\\System32\\Spool\\Printers\\*.*"; net start spooler',
          checklist: [
            'Cancel all pending print jobs',
            'Run the command as Administrator',
            'Try printing your document again'
          ]
        },
        Mac: {
          id: 'mac-print',
          title: 'Reset Printing System',
          description: 'Restart the CUPS printing service on macOS.',
          command: 'sudo killall -HUP cupsd',
          checklist: [
            'Open Terminal',
            'Run the command to restart CUPS',
            'If issues persist, reset via System Settings > Printers'
          ]
        }
      }
    },
    {
      id: 'font-cache',
      label: 'Corrupt Font Rendering',
      solutions: {
        Windows: {
          id: 'win-font',
          title: 'Rebuild Font Cache',
          description: 'Fix weird text rendering or missing fonts by rebuilding the cache.',
          command: 'net stop FontCache; Remove-Item -Path "$env:LOCALAPPDATA\\GDIPFONTCACHEV1.DAT" -Force; net start FontCache',
          checklist: [
            'Close all design and office apps',
            'Run the command as Administrator',
            'Restart your computer'
          ]
        },
        Mac: {
          id: 'mac-font',
          title: 'Clear Font Databases',
          description: 'Reset the macOS font database to fix rendering glitches.',
          command: 'sudo atsutil databases -remove; atsutil server -shutdown; atsutil server -ping',
          checklist: [
            'Open Terminal',
            'Run the command to reset ATS',
            'Restart your Mac immediately'
          ]
        }
      }
    },
    {
      id: 'dns-leak',
      label: 'DNS Performance/Security',
      solutions: {
        Windows: {
          id: 'win-dns',
          title: 'Set Cloudflare DNS',
          description: 'Switch to 1.1.1.1 for faster and more private browsing.',
          command: 'Set-DnsClientServerAddress -InterfaceAlias "Wi-Fi" -ServerAddresses ("1.1.1.1","1.0.0.1")',
          checklist: [
            'Identify your active network interface name',
            'Run the command as Administrator',
            'Verify at 1.1.1.1/help'
          ]
        },
        Mac: {
          id: 'mac-dns',
          title: 'Set Google DNS',
          description: 'Switch to 8.8.8.8 for reliable name resolution.',
          command: 'networksetup -setdnsservers Wi-Fi 8.8.8.8 8.8.4.4',
          checklist: [
            'Open Terminal',
            'Run the command (replace Wi-Fi if using Ethernet)',
            'Flush DNS cache after switching'
          ]
        }
      }
    },
    {
      id: 'app-leftovers',
      label: 'App Leftovers',
      solutions: {
        Windows: {
          id: 'win-leftovers',
          title: 'Clean AppData Residue',
          description: 'Find folders of uninstalled apps still taking up space in AppData.',
          command: 'Get-ChildItem -Path "$env:APPDATA", "$env:LOCALAPPDATA" | Select-Object Name, LastWriteTime | Sort-Object LastWriteTime',
          checklist: [
            'Run the command to see app folders',
            'Identify folders of apps you uninstalled long ago',
            'Manually delete the identified folders'
          ]
        },
        Mac: {
          id: 'mac-leftovers',
          title: 'Clean Application Support',
          description: 'Remove data left behind by deleted apps in Application Support.',
          command: 'ls ~/Library/Application\\ Support',
          checklist: [
            'Open Terminal and run the command',
            'Look for folders named after deleted apps',
            'Delete them using: rm -rf ~/Library/Application\\ Support/AppName'
          ]
        }
      }
    },
    {
      id: 'spotlight-indexing',
      label: 'Search is Slow',
      solutions: {
        Windows: {
          id: 'win-search',
          title: 'Rebuild Search Index',
          description: 'Fix Windows Search by forcing a complete re-index.',
          command: 'Stop-Service WSearch; del C:\\ProgramData\\Microsoft\\Search\\Data\\Applications\\Windows\\Windows.edb; Start-Service WSearch',
          checklist: [
            'Open PowerShell as Administrator',
            'Run the command to purge the index file',
            'Wait a few hours for the index to rebuild'
          ]
        },
        Mac: {
          id: 'mac-search',
          title: 'Rebuild Spotlight Index',
          description: 'Force macOS to re-index your entire drive for faster searching.',
          command: 'sudo mdutil -E /',
          checklist: [
            'Open Terminal',
            'Run the command with sudo',
            'Check indexing progress in Spotlight (Cmd+Space)'
          ]
        }
      }
    },
    {
      id: 'hibernation-file',
      label: 'Huge Hibernation File',
      solutions: {
        Windows: {
          id: 'win-hiber',
          title: 'Disable Hibernation',
          description: 'Reclaim several GBs of space by disabling the hibernation file (hiberfil.sys).',
          command: 'powercfg -h off',
          checklist: [
            'Open PowerShell as Administrator',
            'Run the command',
            'Note: This will disable the "Hibernate" option in power menu'
          ]
        },
        Mac: {
          id: 'mac-sleep',
          title: 'Disable Sleep Image',
          description: 'Reclaim space used by the sleep image file on older Macs.',
          command: 'sudo pmset -a hibernatemode 0; sudo rm /private/var/vm/sleepimage',
          checklist: [
            'Open Terminal',
            'Run the command to disable sleep image',
            'Check /private/var/vm/ to verify removal'
          ]
        }
      }
    },
    {
      id: 'time-sync',
      label: 'Incorrect System Time',
      solutions: {
        Windows: {
          id: 'win-time',
          title: 'Force Time Sync',
          description: 'Fix SSL errors and login issues caused by incorrect system time.',
          command: 'w32tm /resync',
          checklist: [
            'Open PowerShell as Administrator',
            'Ensure you are connected to the internet',
            'Run the command to sync with time.windows.com'
          ]
        },
        Mac: {
          id: 'mac-time',
          title: 'Reset Time Server',
          description: 'Force macOS to sync with Apple\'s time servers.',
          command: 'sudo sntp -sS time.apple.com',
          checklist: [
            'Open Terminal',
            'Run the command with sudo',
            'Verify time in System Settings > Date & Time'
          ]
        }
      }
    },
    {
      id: 'dock-glitch',
      label: 'UI/Dock Glitches',
      solutions: {
        Windows: {
          id: 'win-explorer',
          title: 'Restart Windows Explorer',
          description: 'Fix a frozen taskbar, start menu, or desktop icons.',
          command: 'taskkill /f /im explorer.exe; start explorer.exe',
          checklist: [
            'Run the command in PowerShell',
            'Your desktop will disappear for a second',
            'The UI will reload fresh'
          ]
        },
        Mac: {
          id: 'mac-dock',
          title: 'Reset Dock & Finder',
          description: 'Fix a frozen Dock or unresponsive Finder windows.',
          command: 'killall Dock; killall Finder',
          checklist: [
            'Open Terminal',
            'Run the command',
            'The Dock and Finder will restart automatically'
          ]
        }
      }
    }
  ]
};
