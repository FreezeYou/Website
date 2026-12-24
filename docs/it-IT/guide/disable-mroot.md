# Disattiva NoRoot
Quando la modalità NoRoot è attiva, `FreezeYou` possiede l'autorizzazione di Device Owner (DPM) o Profile Owner. Se vuoi smettere di usare la modalità NoRoot, passare a un'altra modalità o disinstallare `FreezeYou`, revoca prima questa autorizzazione.

::: warning Prima di iniziare
Assicurati di **scongelare** tutte le applicazioni congelate in `FreezeYou` prima di revocare l'autorizzazione della modalità NoRoot. In caso contrario, quelle applicazioni rimarranno nascoste dopo la revoca dell'autorizzazione.

Se prevedi di disinstallare o reinstallare `FreezeYou` in seguito e desideri conservare elenchi, impostazioni o attività pianificate, esporta prima un backup in `Settings` → `Backup and Restore`.
:::

## Revoca l'autorizzazione Device Owner (DPM)
1. Apri `FreezeYou` e assicurati che tutte le applicazioni congelate siano state scongelate.
2. Apri il menu e vai su `Settings` → `Danger Zone`.
3. Tocca `Release no-root mode permission`.
4. Tocca `Yes` nella finestra di conferma e attendi il messaggio `Success`.

## Revoca l'autorizzazione Profile Owner
1. Apri `FreezeYou` e assicurati che tutte le applicazioni congelate siano state scongelate.
2. Apri il menu e vai su `Settings` → `Danger Zone`.
3. Tocca `Release profile owner permission` (Android 7.0+).
4. Tocca `Yes` nella finestra di conferma e attendi il messaggio `Success`.

* Se `FreezeYou` è stato attivato come Profile Owner all'interno di un profilo di lavoro separato (profilo gestito), puoi anche rimuovere direttamente quel profilo di lavoro dalle impostazioni di sistema di Android. **Attenzione:** La rimozione del profilo di lavoro elimina tutte le app e i dati locali al suo interno. Se il dispositivo è gestito da un’organizzazione, contatta prima l’amministratore. Prima di rimuoverlo, assicurati che tutti i dati che puoi conservare, incluso il backup di FreezeYou, siano accessibili al di fuori del profilo.

## Dopo aver revocato l'autorizzazione
* Se desideri solo disattivare la modalità NoRoot e continuare a usare `FreezeYou` (ad esempio per passare alla modalità Shizuku o Root), hai già finito.
* Se desideri anche disinstallare `FreezeYou`, tocca `Uninstall` in `Settings` → `Danger Zone`, oppure disinstallalo normalmente dal launcher o da `Impostazioni` di Android → `App`.
* Se il pulsante di sistema `Disinstalla` risulta ancora disabilitato dopo aver revocato l'autorizzazione Device Owner o Profile Owner, apri `Impostazioni` di Android → `App di amministrazione dispositivo` (la posizione varia in base al dispositivo, di solito in `Sicurezza` o `App` → `Accesso speciale alle app`), disattiva `FreezeYou` e riprova.

## Risoluzione dei problemi
### Impossibile trovare o aprire FreezeYou
* Se hai nascosto l'icona di `FreezeYou` dal launcher, vai in `Impostazioni` di Android → `App` → `FreezeYou` → `Spazio di archiviazione` e tocca `Gestisci spazio` per aprire direttamente le `Settings` di `FreezeYou`.
* Puoi anche aprire direttamente le `Settings` di `FreezeYou` tramite ADB:

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### La revoca dell'autorizzazione non riesce
* Aggiorna prima `FreezeYou` all'ultima versione e riprova → [Download](../download/)
* Nota: il comando `adb shell dpm remove-active-admin` non funziona sulle normali build di rilascio di `FreezeYou`, perché Android lo consente solo per le app di debug con flag `testOnly`. Revoca sempre l'autorizzazione Device Owner o Profile Owner dall'interno di `FreezeYou` (`Settings` → `Danger Zone`).
* Se `FreezeYou` non può comunque essere aperto o aggiornato su un dispositivo senza root, il ripristino ai dati di fabbrica è l'ultima risorsa per rimuovere un Device Owner attivo. **Attenzione:** Il ripristino ai dati di fabbrica cancella i dati locali dell’intero dispositivo, inclusi i dati personali e di lavoro. Esegui il backup dei dati necessari e verifica di poterli ripristinare prima di procedere.

### Applicazioni non scongelate prima della revoca
* Se alcune applicazioni sono ancora nascoste dopo aver revocato la modalità NoRoot, riattiva la modalità NoRoot e scongelale in `FreezeYou` → [Enable NoRoot](./enable-mroot.md)

## More Info
* [Enable NoRoot](./enable-mroot.md)
* [NoRoot Faq](../faq/mroot.md)

## Need Help
- [Contact Us](../about/contactUs.md)
