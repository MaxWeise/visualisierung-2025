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


available_parties = {
    Countries.AUSTRIA: _austria,
    Countries.BELGIUM: _belgium,
    Countries.CROATIA: _croatia,
    Countries.CYPRUS: _cyprus,
    Countries.FINLAND: _finland,
    Countries.FRANCE: _france,
    Countries.GERMANY_1: _germany,
    Countries.GERMANY_2: _germany,
}
