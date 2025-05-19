"""This file holds the mapping of party names to an index.

Created: 18.05.2025
@author: Max Weise
"""

from app.parties.countries import Countries

_austria = {
    1: "SPÖ",
    2: "ÖVP",
    3: "FPÖ",
    4: "JETZT",
    5: "Grüne",
    6: "KPÖ",
    7: "NEOS",
    8: "Other",
}

_belgium = {
    1: "Groen!",
    2: "CD&V",
    3: "N-VA",
    4: "Sp.a (Vooruit)",
    5: "PVDA",
    6: "Vlaams Belang",
    7: "Open VLD",
    8: "cdH (Les Engagés)",
    9: "Ecolo",
    10: "MR",
    11: "PS",
    12: "PTB",
    13: "DéFI",
    14: "Blank",
    15: "Invalid",
    16: "Other",
}


_croatia = {
    1: "HDZ, HSLS",
    2: "Restart koalicija – SDP, HSS, HSU, SNAGA, GLAS, IDS, PGS",
    3: "DP Miroslava Škore, Hrvatski suverenisti, Blok za Hrvatsku, HKS, Hrast, SU, Zelena Lista",
    4: "Most",
    5: "Možemo! - politička platforma, Zageb je naš, NL, RF, ORAH, Za Grad",
    6: "SiP, Pametno, Fokus",
    7: "Narodna stranka - Reformisti - Hrvatska seljačka stranka braće Radić, Stranka hrvatskih umirovljenika",
    8: "HNS",
    9: "SDSS",
    10: "Other",
}


_cyprus = {
    1: "Generation Change",
    2: "Solidarity Movement (KINIMA ALLILEGII)",
    3: "Famagusta for Cyprus",
    4: "Progressive Party of Working People (AKEL)",
    5: "Awakening 2020",
    6: "Democratic Front (DIPA)",
    7: "Democratic Party (DIKO)",
    8: "Democratic Rally (DISY)",
    9: "National Popular Front (ELAM)",
    10: "Active Citizens – United Cypriot Hunters Movement",
    11: "The Cyprus Green Party",
    12: "Social Democrats (KS EDEK)",
    13: "Animal Party Cyprus",
    14: "Patriotic Coalition",
    15: "People's Breath",
    16: "Other",
}


_finland = {
    1: "Social Democratic Party",
    2: "The Centre Party",
    3: "The National Coalition Party",
    4: "The Swedish People's Party (SPP)",
    5: "Christian Democrats",
    6: "Green League",
    7: "Left Alliance",
    8: "True Finns",
    9: "The Liberal Party - Freedom to Choose",
    10: "Pirate Party",
    11: "Animal Justice Party",
    12: "Feminist Party",
    13: "Citizens' Union",
    14: "Finnish Reform Movement",
    15: "Finnish People First",
    16: "Movement Now",
    17: "Open Party",
    18: "Communist Party",
    19: "Crystal Party",
    20: "Power Belongs to the People",
    21: "Freedom Alliance",
    22: "Blue-and-Black Movement",
    23: "För Åland",
    24: "Other",
}


_france = {
    1: "LO (Lutte Ouvrière)",
    2: "NPA (Nouveau Parti Anti-Capitaliste)",
    3: "NUPES (Nouvelle Union Populaire Ecologique et Sociale: FI, EELV, PCF, PS)",
    4: "Un candidat divers gauche",
    5: "Ensemble ! (LREM, MODEM et Horizons)",
    6: "Les Républicains et l’UDI",
    7: "l’Union pour la France (Debout la France, Les Patriotes et Génération Frexit)",
    8: "Le Rassemblement national (ex Front National)",
    9: "Reconquête !",
    10: "Blanc",
    11: "Nul",
    31: "Autre",
}


_germany = {
    1: "Christian Democratic Union/Christian Social Union (CDU/CSU)",
    2: "Social Democratic Party (SPD)",
    3: "The Left (Die Linke)",
    4: "Alliance 90/The Greens (Bündnis 90/Die Grünen)",
    5: "Free Democratic Party (FDP)",
    6: "Alternative for Germany (AFD)",
    7: "Free Voters (Freie Wähler)",
    8: "Grassroots Democratic Party of Germany (dieBasis)",
    9: "Party for Labour, Rule of Law, Animal Protection, Promotion of Elites and Grassroots Democratic Initiative (Die PARTEI)",
    55: "Other",
}


_greece = {
    1: "ΝΔ",
    2: "ΣΥΡΙΖΑ",
    3: "ΚΙΝΑ.ΑΛ",
    4: "ΚΚΕ",
    5: "Ελληνική Λύση",
    6: "Σπαρτιάτες",
    7: "Νίκη",
    8: "Πλεύση Ελευθερίας",
    9: "Ανταρσία",
    10: "Νεά Αριστερά",
    11: "ΜέΡΑ25",
    12: "ΛΑΟΣ",
    13: "Οικολόγοι Πράσινοι",
    14: "Δημιουργία Ξανά",
    15: "Ένωση Κεντρώων",
    32: "Invalid",
    33: "Blank",
}


_hungary = {
    1: "Ellenzéki Összefogás (DK-JOBBIK-LMP-MOMENTUM-MSZP-LMP-PÁRBESZÉD)",
    2: "NÉP (Normális Élet Pártja)",
    3: "MKKP (Magyar Kétfarkú Kutya Párt)",
    4: "Momentum Mozgalom",
    5: "Mi Hazánk",
    6: "6 FIDESZ-KDNP (Fidesz Magyar Polgári Szövetség-Kereszténydemokrata Néppárt)",
    55: "Other",
}


_iceland = {
    1: "Ábyrga framtíð",
    2: "Flokk fólksins",
    3: "Framsóknarflokkinn",
    4: "Frjálslynda lýðræðisflokkinn",
    5: "Miðflokkinn",
    6: "Pírata",
    7: "Samfylkinguna",
    8: "Sjálfstæðisflokkinn",
    9: "Sósíalistaflokkurinn",
    10: "Viðreisn",
    11: "Vinstri hreyfinguna - grænt framboð",
}

_ireland = {
    1: "Fianna Fáil",
    2: "Fine Gael",
    3: "Labour",
    4: "Sinn Féin",
    5: "Independent",
    6: "Green Party",
    7: "Socialist Party",
    8: "Solidarity/People Before Profit (Solidarity/PBP)",
    9: "RENUA Ireland",
    10: "Aontu",
    11: "Social Democrats",
    12: "Other",
}

_italy = {
    1: "Fratelli d'Italia",
    2: "Partido Democratico (PD)",
    3: "Movimento 5 Stelle",
    4: "Lega",
    5: "Forza Italia",
    6: "Terzo Polo (Azione-Italia Viva)",
    7: "Alleanza Verdi e Sinistra",
    8: "+ Europa",
    9: "Italexit",
    10: "Unione Popolare",
    11: "Italia Sovrana e Popolare",
    31: "Altro",
}

_lithuania = {
    1: "Political Party 'The Way of Courage' (DK)",
    2: "Party 'Freedom and Justice' (LT)",
    3: "Freedom Party (LP)",
    4: "Lithuanian People's Party (LLP)",
    5: "Homeland Union - Lithuanian Christian Democrats (TS-LKD)",
    6: "Centre Party - Nationalists (CPT)",
    7: "National Alliance (NS)",
    8: "Electoral Action of Poles in Lithuania-Christian Families Alliance (LLRA-KSS)",
    9: "Social Democratic Labour Party of Lithuania (LSDDP)",
    10: "Union of Intergenerational Solidarity - Cohesion for Lithuania (KSSL)",
    11: "Party 'Lithuania - For everyone' (LV)",
    12: "Liberals' Movement of the Republic of Lithuania (LRLS)",
    13: "Lithuanian Peasant and Greens Union (LVZS)",
    14: "Lithuanian Greens Party (LZP)",
    15: "Christian Union (KS)",
    16: "Labour Party (DP)",
    17: "Lithuanian Social Democratic Party (LSDP)",
    18: "Political Party 'List of Lithuania' (LS)",
    65: "Other",
}

available_parties = {
    Countries.AUSTRIA: _austria,
    Countries.BELGIUM: _belgium,
    Countries.CROATIA: _croatia,
    Countries.CYPRUS: _cyprus,
    Countries.FINLAND: _finland,
    Countries.FRANCE: _france,
    Countries.GERMANY_1: _germany,
    Countries.GERMANY_2: _germany,
    Countries.GREECE: _greece,
    Countries.HUNGARY: _hungary,
    Countries.ICELAND: _iceland,
    Countries.IRELAND: _ireland,
    Countries.ITALY: _italy,
    Countries.LITHUANIA_1: _lithuania,
    Countries.LITHUANIA_2: _lithuania,
    Countries.LITHUANIA_3: _lithuania,
}
