"""Shortest fixed-start / fixed-end tour on measured pedestrian-network distances (Held–Karp)."""
from functools import lru_cache

def shortest_order(start, stops, finish, distance):
    pool=[start,*stops,finish]
    costs=[[0.0 if i==j else distance(a,b) for j,b in enumerate(pool)] for i,a in enumerate(pool)]
    size=len(stops)
    @lru_cache(None)
    def remaining(at,mask):
        if mask==0:return costs[at][-1]
        candidates=mask; best=float('inf')
        while candidates:
            bit=candidates&-candidates;j=bit.bit_length()
            best=min(best,costs[at][j]+remaining(j,mask^bit))
            candidates^=bit
        return best
    mask=(1<<size)-1;at=0;sequence=[start]
    while mask:
        j=min((i+1 for i in range(size) if mask>>i&1),key=lambda i:costs[at][i]+remaining(i,mask^(1<<(i-1))))
        sequence.append(pool[j]);mask^=1<<(j-1);at=j
    return [*sequence,finish]
