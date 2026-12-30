#!/bin/sh
# Baut das Joomla-Paket nach releases/ und trägt Version und Prüfsumme in updates.xml ein
set -e
cd "$(dirname "$0")"
V=$(sed -n 's:.*<version>\(.*\)</version>.*:\1:p' src/rf_wasserlayout.xml)
Z="releases/rf_wasserlayout_$V.zip"
mkdir -p releases
rm -f "$Z"
(cd src && zip -qr -X "../$Z" .)
S=$(sha256sum "$Z" | cut -d' ' -f1)
cat > updates.xml <<X
<?xml version="1.0" encoding="utf-8"?>
<updates>
	<update>
		<name>RF Wasserlayout</name>
		<description>Animierter Wasser-Kopfbereich für Cassiopeia.</description>
		<element>rf_wasserlayout</element>
		<type>file</type>
		<client>site</client>
		<version>$V</version>
		<infourl title="Änderungen">https://github.com/wrfleischer/rf-wasserlayout/blob/main/CHANGELOG.md</infourl>
		<downloads>
			<downloadurl type="full" format="zip">https://raw.githubusercontent.com/wrfleischer/rf-wasserlayout/main/$Z</downloadurl>
		</downloads>
		<sha256>$S</sha256>
		<tags><tag>stable</tag></tags>
		<maintainer>Ralf Fleischer</maintainer>
		<maintainerurl>https://github.com/wrfleischer/rf-wasserlayout</maintainerurl>
		<targetplatform name="joomla" version="6\..*"/>
	</update>
</updates>
X
echo "$Z"
