#!/usr/bin/env python3
"""Mehmet ile Yapay Zeka kanalının herkese açık son videolarını YouTube RSS akışından
okuyup sitenin kullandığı videolar.json dosyasına yazar.

RSS akışında yalnızca herkese açık videolar bulunur; gizli, liste dışı ve planlanmış
videolar yayına girene kadar listede görünmez.
Kullanım: python3 videolar.py videolar.json
"""
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone

KANAL = "UCXc9broTgew1457QMIjgpNw"
ADRES = "https://www.youtube.com/feeds/videos.xml?channel_id=" + KANAL
EN_FAZLA = 8
TR = timezone(timedelta(hours=3))  # Türkiye saati
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}


def oku():
    istek = urllib.request.Request(ADRES, headers={"User-Agent": "mehmetcincioglu.com video listesi"})
    with urllib.request.urlopen(istek, timeout=30) as yanit:
        return ET.fromstring(yanit.read())


def ayikla(kok):
    videolar = []
    for e in kok.findall("a:entry", NS):
        vid = (e.findtext("yt:videoId", default="", namespaces=NS) or "").strip()
        kanal = (e.findtext("yt:channelId", default="", namespaces=NS) or "").strip()
        if kanal != KANAL or not re.fullmatch(r"[A-Za-z0-9_-]{11}", vid):
            continue
        bag = e.find("a:link[@rel='alternate']", NS)
        adres = bag.get("href", "") if bag is not None else ""
        baslik = (e.findtext("a:title", default="", namespaces=NS) or "").strip()
        baslik = re.sub(r"\s*#shorts\b", "", baslik, flags=re.I).strip()[:140]
        try:
            an = datetime.fromisoformat((e.findtext("a:published", default="", namespaces=NS) or "").strip())
        except ValueError:
            continue
        if an.tzinfo is None:
            an = an.replace(tzinfo=timezone.utc)
        an = an.astimezone(TR)
        videolar.append({
            "id": vid,
            "baslik": baslik or "Yeni video",
            "tur": "shorts" if "/shorts/" in adres else "video",
            "tarih": an.strftime("%Y-%m-%d"),
            "_an": an,
        })
    videolar.sort(key=lambda v: v.pop("_an"), reverse=True)
    return videolar[:EN_FAZLA]


def main(cikti):
    try:
        kok = oku()
    except Exception as hata:  # Ağ veya YouTube hatasında eski liste kalır
        print("RSS okunamadı, liste değiştirilmedi:", hata)
        return 0
    yeni = json.dumps({"videolar": ayikla(kok)}, ensure_ascii=False, indent=1) + "\n"
    try:
        eski = open(cikti, encoding="utf-8").read()
    except FileNotFoundError:
        eski = ""
    if yeni == eski:
        print("Değişiklik yok.")
        return 0
    open(cikti, "w", encoding="utf-8").write(yeni)
    print("Liste güncellendi.")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "videolar.json"))
