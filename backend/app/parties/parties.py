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


available_parties = {
    Countries.AUSTRIA: _austria,
    Countries.BELGIUM: _belgium,
    Countries.CROATIA: _croatia,
}
