# Verwenden der API
Diese Readme Datei enthält eine Anleitung, um die Python API lokal zum Laufen
zu bringen.

## Voraussetzungen
Wir arbeiten grundsätzlich im Ordner `backend`.

### Erstellen einer vituellen Umgebung
Wenn man mit Python arbeitet, ist es immer gut, wenn man Pakete in einer
virtuellen Umgebung (venv) installiert. Diese venv dient als Abstraktion der
Ausführumgebung und sorgt dafür, dass es keine Konflikte zwischen Paketen
verschiedener Versionen gibt. Um eine venv zu erstellen, kann einfach
das `venv` Modul von Python verwendet werden:

```python3 -m venv <name-der-venv>```

Als Name wird normalerweise `venv` oder `.venv` verwendet. Grundätzlich ist es aber
egal.

Die venv wird aktiviert, indem man den folgenden Befehl im Terminal ausführt:

```source <name-der-venv>/bin/activate```

Wenn das geklappt hat, müsste im Terminal `(<name-der-venv>)` entweder vor oder
über der Kommandozeile angezeigt werden.

### Installieren von Paketen
In die erstellte venv können nun die Pakete installiert werden.
Das kann man mit 

```pip install -e .```

machen. Sobald alles durchgelaufen ist, kann man mit dem Befehl `pip list`
überprüfen, ob die Pakete auch installiert wurden oder nicht. Wenn alle
Pakete da sind, kann man die API nun verwenden.

## Verwenden der API
Wir befinden uns wieder im Ordner backend. Es ist wichtig, dass der vollständige
Datensatz im Ordner `data` vorhanden ist.

### Starten
Als Framework für die API wird FastAPI verwendet. Um die API zu starten, wird der
Befehl 

```fastapi dev app/api.py```

verwendet. Der Befehl startet einen Developmentserver, welche die Daten über
die Adresse `localhost:8000` zur Verfügung stellt.

### Datenzugriff
Wenn im Terminal kein Fehler zu sehen ist, kann man auf die Seite `localhost:8000`
gehen. Im Browser sollte ein JSON Objekt zu sehen sein mit dem Text
`api is live`.

Über `localhost:8000/docs` kann die automatisch generierte Dokumentation
eingesehen werden, welche außerdem eine Möglichkeit bietet, die API Endpunkte
direkt auszuprobieren.

### Stoppen
Die API kann im Terminal über `ctrl+c` gestoppt werden. Manchmal reagiert FastAPI
nicht. Dann muss der Terminal gekillt werden.
