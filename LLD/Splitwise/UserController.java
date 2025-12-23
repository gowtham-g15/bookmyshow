package Splitwise;
import java.util.*;

public class UserController {

    private final Map<String, User> users= new HashMap<>();
    public User addUser(String name, String id) {
        users.putIfAbsent(id, new User(name, id));
        return getUser(id);
    }
    public User getUser(String id) {
        return users.get(id);
    }
    public void removeUser(String id) {
        users.remove(id);
    }
}