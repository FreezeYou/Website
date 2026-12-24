# 解除免ROOT
啟用免ROOT模式後，`FreezeYou` 會持有裝置擁有者（Device Owner / DPM）或設定檔擁有者（Profile Owner）權限。如需停用免ROOT模式、切換其他模式，或移除 `FreezeYou`，請先解除該權限。

::: warning 操作前請注意
在解除免ROOT權限之前，請務必先在 `FreezeYou` 中**解凍**所有已凍結的應用程式。否則解除權限後，這些應用程式仍會保持隱藏狀態。

如果之後打算移除或重新安裝 `FreezeYou` 並保留清單、設定或計劃任務，建議先前往 `更多設置` → `備份與還原` 匯出備份。
:::

## 解除裝置擁有者（Device Owner / DPM）權限
1. 開啟 `FreezeYou`，並確認所有已凍結的應用程式皆已解凍。
2. 開啟選單，前往 `更多設置` → `危險區`。
3. 點擊 `解除免ROOT`。
4. 在確認對話框中點擊 `是`，等待出現 `成功` 提示即可。

## 釋放設定檔擁有者（Profile Owner）權限
1. 開啟 `FreezeYou`，並確認所有已凍結的應用程式皆已解凍。
2. 開啟選單，前往 `更多設置` → `危險區`。
3. 點擊 `Release profile owner permission`（釋放設定檔擁有者權限，需 Android 7.0 及以上）。
4. 在確認對話框中點擊 `是`，等待出現 `成功` 提示即可。

* 如果 `FreezeYou` 是在獨立的工作設定檔（受管理設定檔）中啟用的設定檔擁有者模式，也可以直接在 Android 系統設定中移除該工作設定檔。 **注意：** 移除工作設定檔會刪除其中的所有應用程式及本機資料。如果裝置由機構管理，請先聯絡管理員。移除前，請確認獲准保留的資料（包括 FreezeYou 的備份）在工作設定檔之外仍可存取。

## 解除權限後
* 如果只想停用免ROOT模式並繼續保留 `FreezeYou`（例如改用 Shizuku 或 ROOT 模式），至此即已完成。
* 如果同時需要解除安裝 `FreezeYou`，可在 `更多設置` → `危險區` 中點擊 `移除`，或像一般應用程式一樣從桌面或系統 `設定` → `應用程式` 中解除安裝。
* 如果解除權限後系統的 `解除安裝` 按鈕仍無法使用，請前往系統 `設定` → `裝置管理員應用程式`（不同裝置路徑可能不同，通常位於 `安全性` 或 `應用程式` → `特殊應用程式存取權` 中），停用 `FreezeYou` 後再試。

## 常見問題與疑難排解
### 找不到或無法從桌面開啟 FreezeYou
* 如果隱藏了 `FreezeYou` 的桌面圖示，可進入系統 `設定` → `應用程式` → `FreezeYou` → `儲存空間`，點擊 `管理空間` 即可直接進入 `FreezeYou` 的 `更多設置`。
* 也可以透過 ADB 指令直接開啟 `FreezeYou` 的設定介面：

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### 解除權限失敗
* 請先將 `FreezeYou` 更新至最新版本後再重試 → [下載](../download/)
* 注意：`adb shell dpm remove-active-admin` 無法用於正式版 `FreezeYou`，因為 Android 僅允許對 `testOnly` 除錯應用程式執行該指令。請一律在 `FreezeYou` 內部（`更多設置` → `危險區`）解除權限。
* 如果在未 ROOT 的裝置上，即使覆蓋安裝或更新後仍無法開啟 `FreezeYou`，恢復原廠設定是清除裝置擁有者權限的最後手段。 **注意：** 恢復原廠設定會清除整部裝置上的本機資料，包括個人及工作資料。請先備份需要保留的資料，並確認可以還原。

### 解除前忘記解凍已凍結的應用程式
* 如果解除免ROOT後仍有應用程式處於隱藏狀態，請重新啟用免ROOT模式，並在 `FreezeYou` 中將它們解凍 → [Enable NoRoot](./enable-mroot.md)

## 更多訊息
* [Enable NoRoot](./enable-mroot.md)
* [NoRoot Faq](../faq/mroot.md)

## 需要幫助
- [聯繫我們](../about/contactUs.md)
