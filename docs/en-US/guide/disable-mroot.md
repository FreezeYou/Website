# Disable NoRoot
When NoRoot mode is enabled, `FreezeYou` holds Device Owner (DPM) or Profile Owner permission. If you want to stop using NoRoot mode, switch to another mode, or uninstall `FreezeYou`, revoke this permission first.

::: warning Before You Start
Make sure to **unfreeze** all frozen applications in `FreezeYou` before revoking NoRoot mode permission. Otherwise, those applications will remain hidden after the permission is revoked.

If you plan to uninstall or reinstall `FreezeYou` afterward and want to keep your lists, settings, or scheduled tasks, export a backup first in `Settings` → `Backup and Restore`.
:::

## Revoke Device Owner (DPM) Permission
1. Open `FreezeYou` and make sure all frozen applications have been unfrozen.
2. Open the menu and go to `Settings` → `Danger Zone`.
3. Tap `Release no-root mode permission`.
4. Tap `Yes` in the confirmation dialog and wait for the `Success` toast.

## Revoke Profile Owner Permission
1. Open `FreezeYou` and make sure all frozen applications have been unfrozen.
2. Open the menu and go to `Settings` → `Danger Zone`.
3. Tap `Release profile owner permission` (Android 7.0+).
4. Tap `Yes` in the confirmation dialog and wait for the `Success` toast.

* If `FreezeYou` was activated as Profile Owner inside a separate Work Profile (managed profile), you can also remove that Work Profile directly in Android system settings. **Warning:** Removing the Work Profile deletes all apps and local data in that profile. If your device is managed by an organization, contact your administrator first. Before removing the profile, make sure any data you are allowed to retain, including your FreezeYou backup, can be accessed outside it.

## After Revoking Permission
* If you only want to disable NoRoot mode and keep using `FreezeYou` (for example, to switch to Shizuku or Root mode), you are all set.
* If you also want to uninstall `FreezeYou`, tap `Uninstall` in `Settings` → `Danger Zone`, or uninstall it normally from your launcher or Android system `Settings` → `Apps`.
* If the system `Uninstall` button is still disabled after revoking Device Owner or Profile Owner permission, open Android system `Settings` → `Device admin apps` (location varies by device, usually under `Security` or `Apps` → `Special app access`), deactivate `FreezeYou`, and then try again.

## Troubleshooting
### Cannot find or open FreezeYou
* If you hid `FreezeYou`'s launcher icon, go to Android system `Settings` → `Apps` → `FreezeYou` → `Storage` and tap `Manage space` to open `FreezeYou`'s `Settings` directly.
* You can also open `FreezeYou`'s `Settings` directly using ADB:

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### Revoking permission fails
* Update `FreezeYou` to the latest version first and try again → [Download](../download/)
* Note: Running `adb shell dpm remove-active-admin` does not work on normal release builds of `FreezeYou`, because Android only allows that command for `testOnly` debug apps. Always revoke Device Owner or Profile Owner permission from inside `FreezeYou` (`Settings` → `Danger Zone`).
* If `FreezeYou` still cannot be opened or updated on a non-rooted device, performing a factory reset is the last resort to clear an active Device Owner. **Warning:** A factory reset erases local data across the entire device, including personal and work data. Back up the data you need and verify that you can restore it before resetting.

### Forgot to unfreeze applications before revoking
* If some applications are still hidden after revoking NoRoot mode, re-enable NoRoot mode and unfreeze them in `FreezeYou` → [Enable NoRoot](./enable-mroot.md)

## More Info
* [Enable NoRoot](./enable-mroot.md)
* [NoRoot Faq](../faq/mroot.md)

## Need Help
- [Contact Us](../about/contactUs.md)
