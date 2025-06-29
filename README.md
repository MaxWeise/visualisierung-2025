# Starten der Anwendung
Im Repo ist der Branch `evaluation/visualisuerung` für die Evaluation der
Anwendung vorgesehen. Dieser Branch wird nur für Entsprechende Ereignisse
(Evaluation, Endabgabe) mit den dafür notwendigen Änderungen aktualisiert.
Auf den anderen Branches werden (sofern möglich) Änderungen weiterhin
durchgeführt und Feedback eingearbeitet. Deshalb sollte der branch `evaluation/visualisuerung`
für die Evaluation ausgeckeckt werden.

Um die Anwendung zu verwenden, ist eine Docker Installation nötig. Sobald docker
installiert ist, kann der Source Code heruntergeladen werden (entweder über
`git clone` oder als zip-Archiv). Im Ordner `vis25` befindet sich eine
`compose.yaml` Datei, die alle Informationen bereitstellt, damit Docker die
Anwendung starten kann. 

Um die Anwendung zu starten navigiert man in den `vis25` Ordner, und führt dort
den Befehl `docker compose up --build` aus. Die Front- und Backend werden
automatisch gestartet und die Anwendung steht über `localhost:8080` zur Verfügung.
Über `localhost:8000` kann direkt auf das Backend der Anwendung zugegriffen werden.
Dort ist eher die Seite `localhost:8000/docs` interessant.
