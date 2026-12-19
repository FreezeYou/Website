# {{@disableNoRoot}}
{{@disableNoRootExtra}}

::: warning {{@beforeDisablingNoRoot}}
{{@disableNoRoot_warning_unfreezeAll}}

{{@disableNoRoot_warning_backup}}
:::

## {{@revokeDeviceOwnerPermission}}
1. {{@disableNoRoot_step_openAndUnfreeze}}
2. {{@disableNoRoot_step_openDangerZone}}
3. {{@disableNoRoot_deviceOwner_step_tapRelease}}
4. {{@disableNoRoot_step_confirmDialog}}

## {{@revokeProfileOwnerPermission}}
1. {{@disableNoRoot_step_openAndUnfreeze}}
2. {{@disableNoRoot_step_openDangerZone}}
3. {{@disableNoRoot_profileOwner_step_tapRelease}}
4. {{@disableNoRoot_step_confirmDialog}}

* {{@disableNoRoot_profileOwner_workProfileNote}}

## {{@afterRevokingNoRoot}}
* {{@disableNoRoot_keepAppNote}}
* {{@disableNoRoot_uninstallAppStep}}
* {{@disableNoRoot_deactivateDeviceAdminNote}}

## {{@disableNoRoot_troubleshooting}}
### {{@disableNoRoot_cannotOpenApp_title}}
* {{@disableNoRoot_cannotOpenApp_manageSpace}}
* {{@disableNoRoot_cannotOpenApp_adb}}

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### {{@disableNoRoot_revokeFailed_title}}
* {{@disableNoRoot_revokeFailed_update}}[{{@download}}](../download/)
* {{@disableNoRoot_revokeFailed_adbNote}}
* {{@disableNoRoot_revokeFailed_lastResort}}

### {{@disableNoRoot_forgotUnfreeze_title}}
* {{@disableNoRoot_forgotUnfreeze_text}}[{{@enableNoRoot}}](./enable-mroot.md)

## {{@moreInfo}}
* [{{@enableNoRoot}}](./enable-mroot.md)
* [{{@noRootFaq}}](../faq/mroot.md)

## {{@needHelp}}
- [{{@contactUs}}](../about/contactUs.md)
