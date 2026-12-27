import re
MON={'January':'Ocak','February':'Şubat','March':'Mart','April':'Nisan','May':'Mayıs','June':'Haziran','July':'Temmuz','August':'Ağustos','September':'Eylül','October':'Ekim','November':'Kasım','December':'Aralık'}
ERA=[(r'\bFo\.?\s?A\.?(?=\s*\d|\b)','DÇ'),(r'\bF\.\s?A\.?','BÇ'),(r'\bS\.\s?A\.?','İÇ'),(r'\bT\.\s?A\.?','ÜÇ'),(r'\bY\.\s?T\.?','AY'),
     (r'\bFA\b','BÇ'),(r'\bSA\b','İÇ'),(r'\bTA\b','ÜÇ'),(r'\bYT\b','AY'),(r'\bFO\b','DÇ'),(r'\bVY\b','VY')]
WORDS=[(r'\bFirst Age\b','Birinci Çağ'),(r'\bSecond Age\b','İkinci Çağ'),(r'\bThird Age\b','Üçüncü Çağ'),(r'\bFourth Age\b','Dördüncü Çağ'),
       (r'\bYears of the Trees\b','Ağaçlar Yılları'),(r'\bYears of the Lamps\b','Lambalar Yılları'),(r'\bShire Reckoning\b','Shire takvimi'),
       (r'\(aged (\d+)\)',r'(\1 yaşında)'),(r'\baged (\d+)\b',r'\1 yaşında')]
WHOLE={'Unknown':'Bilinmiyor','unknown':'Bilinmiyor','Immortal':'Ölümsüz','None':'Yok','Male':'Erkek','Female':'Kadın','Still alive':'Hâlâ yaşıyor','Alive':'Yaşıyor','?':'?','N/A':'—','Unknown.':'Bilinmiyor'}
def rule(v):
    s=str(v).strip()
    if s in WHOLE: return WHOLE[s]
    for a,b in WORDS: s=re.sub(a,b,s)
    for a,b in ERA: s=re.sub(a,b,s)
    s=re.sub(r'\b('+'|'.join(MON)+r')\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{3,4})\b',lambda m:f'{m.group(2)} {MON[m.group(1)]} {m.group(3)}',s)
    s=re.sub(r'\b(\d{1,2})(?:st|nd|rd|th)?\s+('+'|'.join(MON)+r'),?\s+(\d{3,4})\b',lambda m:f'{m.group(1)} {MON[m.group(2)]} {m.group(3)}',s)
    s=re.sub(r'\b('+'|'.join(MON)+r')\b',lambda m:MON[m.group(1)],s)
    return s
ENGLISH=re.compile(r"\b(the|of|and|or|in|at|by|before|after|during|was|is|his|her|with|from|to|on|unknown|early|late|mid|possibly|probably|around|about|c\.|age|years?|sailed|west|died|killed|slain|battle|black|brown|grey|gray|white|dark|golden|blue|green|fair|tall|short|feet|ft|sword|bow|axe|dagger|spear|king|queen|lord|lady|steward|prince|chieftain|still|alive|departed|immortal|none|after|presumably|near|river|forest|mountains?|city|realm|kingdom|ruled|ruler|by|men|elves|dwarves|hobbits)\b",re.I)
def needs_manual(orig,tr):
    return bool(ENGLISH.search(tr))
