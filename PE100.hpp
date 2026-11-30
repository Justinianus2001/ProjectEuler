#include <bits/stdc++.h>
using namespace std;

long long PE100(long long num) {
	long long blue = 3, all = 4;
	while (all <= num) {
		tie(blue, all) = make_pair(blue * 3 + all * 2 - 2, blue * 4 + all * 3 - 3);
	}
	return blue;
}