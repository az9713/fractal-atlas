H="$(cd "$(dirname "$0")" && pwd)"; cd "$H/../../.."; F="${S:-${TMPDIR:-/tmp}/atlas}/film"; mkdir -p "$F/p" "$F/f"
node --check worlds/walk.js && node source/make-walks.cjs || exit 1
find $F/p $F -maxdepth 1 \( -name 'p-*.jpg' -o -name 'g[0-9].jpg' \) -delete
SHOTS=$F/p node worlds/test-paths.cjs > $F/paths.log 2>&1 & a=$!; node worlds/test-trails.cjs > $F/trails.log 2>&1 & b=$!; node worlds/test-measure.cjs > $F/measure.log 2>&1 & c=$!
wait $a; ra=$?; wait $b; rb=$?; wait $c; rc=$?; node $H/grid.cjs; echo "paths $ra trails $rb measure $rc"
grep -A4 FAIL $F/paths.log | grep -v '^ok'; tail -1 $F/paths.log; tail -2 $F/trails.log; tail -2 $F/measure.log; [ $ra$rb$rc = 000 ] || exit 1
for t in walk films; do SHOTS=$F/f node worlds/test-$t.cjs > $F/$t.log 2>&1; r=$?; echo "$t $r"; tail -8 $F/$t.log | cut -c1-300; [ $r = 0 ] || exit 1; done
node worlds/test.cjs > $F/test.log 2>&1; r=$?; echo "worlds $r"; grep -v '^ok' $F/test.log | cut -c1-300 | tail -8; exit $r
