#include <bits/stdc++.h>
using namespace std;

int PE099() {
	freopen("PE099.txt", "r", stdin);
	map<long double, int> lst;
	string s;
	for (int i = 1; cin >> s; i ++) {
		int pos = s.find(','), base = stoi(s.substr(0, pos)), exp = stoi(s.substr(pos + 1));
		lst[exp * log(base)] = i;
	}
	cin.clear();
	return rbegin(lst)->second;
}