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

available_parties = {
    Countries.AUSTRIA: _austria,
    Countries.BELGIUM: _belgium,
    Countries.CROATIA: _croatia,
    Countries.CYPRUS: _cyprus,
    Countries.FINLAND: _finland,
}
