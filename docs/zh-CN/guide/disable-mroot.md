# 解除免ROOT
启用免ROOT模式后，`自冻 FreezeYou` 会持有设备所有者（Device Owner / DPM）或配置文件所有者（Profile Owner）权限。如需停用免ROOT模式、切换其他模式，或卸载 `自冻 FreezeYou`，请先解除该权限。

::: warning 操作前请注意
在解除免ROOT权限之前，请务必先在 `自冻 FreezeYou` 中**解冻**所有已冻结的应用程序。否则解除权限后，这些应用仍会保持隐藏状态。

如果之后打算卸载或重新安装 `自冻 FreezeYou` 并保留列表、设置或计划任务，建议先前往 `更多设置` → `备份与还原` 导出备份。
:::

## 解除设备所有者（Device Owner / DPM）权限
1. 打开 `自冻 FreezeYou`，并确认所有已冻结的应用程序均已解冻。
2. 打开菜单，前往 `更多设置` → `危险区`。
3. 点击 `解除免ROOT`。
4. 在确认弹窗中点击 `是`，等待出现 `成功` 提示即可。

## 释放配置文件所有者（Profile Owner）权限
1. 打开 `自冻 FreezeYou`，并确认所有已冻结的应用程序均已解冻。
2. 打开菜单，前往 `更多设置` → `危险区`。
3. 点击 `释放配置文件所有者（Profile-Owner）权限`（需 Android 7.0 及以上）。
4. 在确认弹窗中点击 `是`，等待出现 `成功` 提示即可。

* 如果 `自冻 FreezeYou` 是在独立的工作资料（托管配置文件）中启用的配置文件所有者模式，也可以直接在系统设置中移除该工作资料。

## 解除权限后
* 如果只想停用免ROOT模式并继续保留 `自冻 FreezeYou`（例如改用 Shizuku 或 ROOT 模式），至此即已完成。
* 如果同时需要卸载 `自冻 FreezeYou`，可在 `更多设置` → `危险区` 中点击 `卸载`，或像普通应用一样从桌面或系统 `设置` → `应用` 中卸载。
* 如果解除权限后系统的 `卸载` 按钮仍不可用，请前往系统 `设置` → `设备管理应用`（不同设备路径可能不同，通常位于 `安全` 或 `应用` → `特殊应用权限` 中），停用 `自冻 FreezeYou` 后再试。

## 常见问题与排错
### 找不到或无法从桌面打开自冻 FreezeYou
* 如果隐藏了 `自冻 FreezeYou` 的桌面图标，可进入系统 `设置` → `应用` → `自冻 FreezeYou` → `存储`，点击 `管理空间` 即可直接进入 `自冻 FreezeYou` 的 `更多设置`。
* 也可以通过 ADB 命令直接打开 `自冻 FreezeYou` 的设置界面：

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### 解除权限失败
* 请先将 `自冻 FreezeYou` 更新至最新版本后再重试 → [下载](../download/)
* 注意：`adb shell dpm remove-active-admin` 无法用于正式版 `自冻 FreezeYou`，因为 Android 仅允许对 `testOnly` 调试应用执行该命令。请始终在 `自冻 FreezeYou` 内部（`更多设置` → `危险区`）解除权限。
* 如果在未 ROOT 的设备上，即使覆盖安装或更新后仍无法打开 `自冻 FreezeYou`，恢复出厂设置是清除设备所有者权限的最后手段。

### 解除前忘记解冻已冻结的应用
* 如果解除免ROOT后仍有应用处于隐藏状态，请重新启用免ROOT模式，并在 `自冻 FreezeYou` 中将它们解冻 → [启用免ROOT](./enable-mroot.md)

## 更多资料
* [启用免ROOT](./enable-mroot.md)
* [免ROOT疑难解答](../faq/mroot.md)

## 需要帮助
- [联系我们](../about/contactUs.md)
