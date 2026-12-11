var test = require('tape');
var Annoy = require('../index');

test('Asking for more neighbors than there are items', fewerItemsTest);

function fewerItemsTest(t) {
  var annoyIndex = new Annoy(3, 'Euclidean');
  annoyIndex.addItem(0, [1, 0, 0]);
  annoyIndex.addItem(1, [0, 1, 0]);
  annoyIndex.addItem(2, [0, 0, 1]);
  annoyIndex.build();

  var neighbors = annoyIndex.getNNsByItem(1, 10, -1, false);
  t.equal(neighbors.length, 3, 'getNNsByItem returns only the 3 items.');
  t.deepEqual(
    neighbors.slice().sort(),
    [0, 1, 2],
    'getNNsByItem returns each item once.'
  );

  var result = annoyIndex.getNNsByVector([0, 1, 0], 10, -1, true);
  t.equal(
    result.neighbors.length,
    3,
    'getNNsByVector returns only the 3 items.'
  );
  t.equal(
    result.distances.length,
    3,
    'getNNsByVector returns one distance per neighbor.'
  );
  t.equal(result.neighbors[0], 1, 'The nearest neighbor is item 1.');
  t.equal(result.distances[0], 0, 'Item 1 is at distance 0.');
  t.ok(
    result.distances.slice(1).every(function isPositive(d) {
      return d > 0;
    }),
    'The other items are at a positive distance.'
  );

  annoyIndex.unload();
  t.end();
}
