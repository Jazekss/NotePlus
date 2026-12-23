; Note+ instalētāja papildinājumi:
; noklusētā mape  C:\Program Files\JKapps\Note+  (kā pārējām JKapps programmām)

!define MUI_CUSTOMFUNCTION_GUIINIT JKapps_GuiInit

Function JKapps_GuiInit
  StrCmp $INSTDIR "$PROGRAMFILES64\Note+" 0 +2
    StrCpy $INSTDIR "$PROGRAMFILES64\JKapps\Note+"

  ; Note+ jau ir instalēts: bez vedņa un bez "atinstalēt pirms instalēšanas" – atjaunojam uz vietas
  ; (tikai progresa josla) un palaižam no jauna. Tiesības jau ir, otrreiz UAC nejautā.
  ClearErrors
  ${GetParameters} $R0
  ${GetOptions} $R0 "/P" $R1
  IfErrors 0 jk_done
  ReadRegStr $R1 SHCTX "Software\Microsoft\Windows\CurrentVersion\Uninstall\Note+" "UninstallString"
  StrCmp $R1 "" jk_done
  Exec '"$EXEPATH" /P /UPDATE /R'
  Quit
  jk_done:
FunctionEnd

; Ja klusā atjaunināšana neizdodas (piem., fails aizņemts), palaižam esošo Note+, lai lietotājs nepaliek bez programmas
Function .onInstFailed
  IfSilent 0 jk_fail_done
  ClearErrors
  ${GetParameters} $R0
  ${GetOptions} $R0 "/R" $R1
  IfErrors jk_fail_done
  IfFileExists "$INSTDIR\noteplus.exe" 0 jk_fail_done
  Exec '"$WINDIR\explorer.exe" "$INSTDIR\noteplus.exe"'   ; caur Explorer – bez administratora tiesībām
  jk_fail_done:
FunctionEnd

; Klusajai instalācijai (/S), kur GUI netiek rādīts
!macro NSIS_HOOK_PREINSTALL
  StrCmp $INSTDIR "$PROGRAMFILES64\Note+" 0 +3
    StrCpy $INSTDIR "$PROGRAMFILES64\JKapps\Note+"
    SetOutPath $INSTDIR
!macroend
