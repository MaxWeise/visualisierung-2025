# Automatisierte Tests mit pytest
In diesem Ordner sind die Tests für die Vis-Anwendung abgelegt. Diese Readme Datei soll als Hilfestellung dienen, um etwas vertrauter mit Pytest und Unittests zu werden.

## Installieren von Pytest
Eigentlich sollte das Framework schon durch das Installiern des Projekts hizugefügt werden. Andernfalls, kann man Pytest einfach durch pip installieren: `pip install pytest`.
Falls uv verwendet wird, kann man auch `uv pip install pytest` ausführen. Wenn alles geklappt hat, sollte im Terminal der Befehl `pytest --version` die installierte Version anzeigen (am Besten 8.3.5 oder höher).

## Erstellen von Tests
Hier ist beispielhaft ein Test implementiert. Alle wichtigen Komponenten werden gleich erklärt.
Pytest ist gleichermaßen schlau wie dumm. Einerseits kann pytest die Testdateien automatisch erkennen, indem es nach einem Ordner namens `tests` oder `test` sucht. Alle Dateien, die mit `test_` beginnen oder mit `_test.py`
enden werden als Testdateien von Pytest erkannt und ausgeführt.

```python
from app.repository import repo_from_csv

def test_repo_initialization() -> None:
    """Test that the repo object gets correctly initalized."""
    # Test Setup
    test_file = pathlib.Path("./tests/test_assets/ESS11.csv")

    # Run the test
    actual = repo_from_csv(test_file)

    # Check conditions
    assert actual
    assert actual._complete_data_frame is not None
    assert actual._media_and_social_trust is not None
    assert actual._politics is not None
    assert actual._subjective_wellbeing is not None
    assert actual._human_values is not None
    assert actual._experience_of_covid is not None
```

Innerhalb der Dateien werden Testfälle als Funktionen aufgeführt. Alle Funktionen, die mit `def test_` beginnen, werden als Test erkannt und ausgeführt. Dabei ist zu beachten, dass keine Daten zwischen den Funktionen
geteilt werden. Tests laufen üblicherweise in drei Stufen ab:

- Erst werden nötige Testdaten erstellt (Dateien lesen, Datenbanken abrufen, objekte erstellen)
- Dann wird der Test ausgeführt.
- Durch `assert` Statements wird überprüft, ob der Test das gemacht hat, was er tun soll.

`assert` Statements prüfen auf bool Werte, man heißt man wenn man wissen will, ob eine Summenfunktion richtig ist, kann man schreiben `assert sum(1+2) == 3`

## Testen
Wenn man einen Testcase geschrieben hat, führt man im Terminal, am besten im Ordner "backend" den befehl `pytest` aus. Dieser sucht alle verfügbaren Testcases und führt diese aus. Sollten alle durchgelaufen sein, 
werden sie mit einem grünen Punkt markiert. Andernfalls wird ein rotes F angezeigt und eine Meldung, was schiefgelaufen ist wird ausgegeben. Sollte ein rotes E auftauchen, hat der Test beispielsweise einen Syntaxfehler.
Dann zählt der Test als nicht bestanden, allerdings nicht, weil die Anwendung nicht tut sondern weil der Test selbst einen bug hat.

## Tips beim Testen
Hier noch ein paar Tips, die ich so über die Zeit gelernt hab

### Tests modular gestalten
Tests sollten nicht voneinander abhängen. Der Klassiker sind Dateien, die nach erfolgreichem / fehlgeschlagenen Test nicht gelöscht wurden. Oder man testet mit einem Objekt, ändert dessen Zustand und geht beim nächsten
Test von diesem geänderten Zustand aus. Deshalb: Jeden Test so behandeln, als sei er der erste der ausgeführt wird. Man hat keinen State, auf dem man aufbauen kann und danach muss man auch wieder aufräumen.

### Konventionen innerhalb der Tests
Persönlich benenne ich meine Tests nach folgendem Schema: `def test_<funktion-die-getestet-wird>_<fehler-oder-bestimmter-zustand>() -> None:`. Im Docstring kann man dann noch mehr Infos zum Test geben. Das hilft auch, wenn man
selbst den Test schreibt:

```python

def test_sum() -> None:
    """Test for the sum function.

    Given two numbers 1 and 2,
    When calling sum with these numbers,
    Then the function should return 3
    """
    ...
    # TODO: implement test
```

Das Given...When...Then... Framework hilft mir immer beim Aufschreiben und Nachvollziehen von Testcases. Noch ein Beispiel:


```python

def test_divide_error_divide_by_zero() -> None:
    """Test for the divide function.

    Given two numbers 1 and 0,
    When calling divide with these numbers,
    Then the function should raise a ZeroDevisionError.
    """
    ...
    # TODO: implement test
```

Wenn man ein Objekt innerhalb des Tests verwendet, nennt man es meistens `under_test`. Der Rückgabewert einer getesteten Funktion / Methode wird als `actual` bezeichnet, da das der Wert ist, den man tatsächlich erhält. Falls für denn Sollwert auch eine Variable angelegt wird, wird diese
analog `expected` genannt. So schreiben sich `assert` Statements als `assert actual == expected`. Wenn pytest eine Zusammenfassung über fehlgeschlagene Tests ausgibt, wird dieses Schema berücksichtigt.



```python

def test_sum() -> None:
    """Test for the sum function.

    Given two numbers 1 and 2,
    When calling sum with these numbers,
    Then the function should return 3
    """
    under_teset = Calculator()

    actual = under_test.sum(1, 2)
    expected = 3

    assert actual == expected

```
