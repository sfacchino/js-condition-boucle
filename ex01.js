function validateUser(username, age, isAdmin) {
	if (username != "mark") {
		isAdmin = true;
	} else {
		return false;
	}
	if (age <= 65 >= 45) {
		isAdmin = true;
	} else {
		return false;
	}
}
validateUser("Mark", 65, true);
validateUser("Kuyo", 47, false);
validateUser("Mark", 45, false);
validateUser("Toto", 44, false);
validateUser("Kyan", 65, false);
