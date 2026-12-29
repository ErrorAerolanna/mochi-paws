set -e
node -e 'import("./catalog.mjs").then(({catalog})=>console.log(catalog.map(x=>x.name).join("\n")))' > /tmp/names
for n in $(cat /tmp/names);do for age in Baby Adult;do convert -size 400x400 -depth 8 rgba:/tmp/$n-$age.rgba -resize 200x200 -colors 200 client/$n-$age.png;done;done
