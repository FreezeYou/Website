# Desabilitar NoRoot
Quando o modo NoRoot está ativado, o `FreezeYou` possui permissão de Device Owner (DPM) ou Profile Owner. Se você quiser parar de usar o modo NoRoot, mudar para outro modo ou desinstalar o `FreezeYou`, revogue essa permissão primeiro.

::: warning Antes de começar
Certifique-se de **descongelar** todos os aplicativos congelados no `FreezeYou` antes de revogar a permissão do modo NoRoot. Caso contrário, esses aplicativos permanecerão ocultos após a revogação da permissão.

Se você planeja desinstalar ou reinstalar o `FreezeYou` depois e quer manter suas listas, configurações ou tarefas agendadas, exporte um backup primeiro em `Settings` → `Backup and Restore`.
:::

## Revogar permissão de Device Owner (DPM)
1. Abra o `FreezeYou` e certifique-se de que todos os aplicativos congelados foram descongelados.
2. Abra o menu e vá em `Settings` → `Danger Zone`.
3. Toque em `Release no-root mode permission`.
4. Toque em `Yes` na caixa de confirmação e aguarde o aviso `Success`.

## Revogar permissão de Profile Owner
1. Abra o `FreezeYou` e certifique-se de que todos os aplicativos congelados foram descongelados.
2. Abra o menu e vá em `Settings` → `Danger Zone`.
3. Toque em `Release profile owner permission` (Android 7.0+).
4. Toque em `Yes` na caixa de confirmação e aguarde o aviso `Success`.

* Se o `FreezeYou` foi ativado como Profile Owner dentro de um Perfil de trabalho separado (perfil gerenciado), você também pode remover esse Perfil de trabalho diretamente nas configurações do sistema Android. **Atenção:** Remover o Perfil de trabalho exclui todos os aplicativos e dados locais desse perfil. Se o dispositivo for gerenciado por uma organização, entre em contato com o administrador primeiro. Antes da remoção, verifique se os dados que você tem permissão para manter, incluindo o backup do FreezeYou, estão acessíveis fora do perfil.

## Após revogar a permissão
* Se você só quer desabilitar o modo NoRoot e continuar usando o `FreezeYou` (por exemplo, para mudar para o modo Shizuku ou Root), está tudo pronto.
* Se também quiser desinstalar o `FreezeYou`, toque em `Uninstall` em `Settings` → `Danger Zone`, ou desinstale normalmente pelo launcher ou em `Configurações` do Android → `Apps`.
* Se o botão `Desinstalar` do sistema ainda estiver desativado após revogar a permissão de Device Owner ou Profile Owner, abra `Configurações` do Android → `Apps de administração do dispositivo` (o caminho varia conforme o aparelho, geralmente em `Segurança` ou `Apps` → `Acesso especial a apps`), desative o `FreezeYou` e tente novamente.

## Solução de problemas
### Não consegue encontrar ou abrir o FreezeYou
* Se você ocultou o ícone do `FreezeYou` no launcher, vá em `Configurações` do Android → `Apps` → `FreezeYou` → `Armazenamento` e toque em `Gerenciar espaço` para abrir diretamente as `Settings` do `FreezeYou`.
* Você também pode abrir as `Settings` do `FreezeYou` diretamente via ADB:

```shell bash:no-line-numbers
adb shell am start -n cf.playhi.freezeyou/.ui.SettingsActivity
```

### Falha ao revogar a permissão
* Atualize o `FreezeYou` para a versão mais recente primeiro e tente novamente → [Transferência](../download/)
* Nota: executar `adb shell dpm remove-active-admin` não funciona em compilações de lançamento normais do `FreezeYou`, pois o Android permite esse comando apenas para apps de depuração marcados como `testOnly`. Sempre revogue a permissão de Device Owner ou Profile Owner dentro do `FreezeYou` (`Settings` → `Danger Zone`).
* Se o `FreezeYou` ainda não puder ser aberto ou atualizado em um dispositivo sem root, restaurar as configurações de fábrica é o último recurso para remover um Device Owner ativo. **Atenção:** A restauração das configurações de fábrica apaga os dados locais de todo o dispositivo, incluindo dados pessoais e de trabalho. Faça backup dos dados necessários e verifique se é possível restaurá-los antes de prosseguir.

### Esqueceu de descongelar aplicativos antes de revogar
* Se alguns aplicativos continuarem ocultos após revogar o modo NoRoot, reative o modo NoRoot e descongele-os no `FreezeYou` → [Habilitar NoRoot](./enable-mroot.md)

## Mais informações
* [Habilitar NoRoot](./enable-mroot.md)
* [NoRoot Faq](../faq/mroot.md)

## Preciso de ajuda
- [Contact Us](../about/contactUs.md)
