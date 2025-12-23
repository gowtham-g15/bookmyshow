package Splitwise;
import java.util.*;

public class Group {
    private final String id;
    private final HashSet<User> members = new HashSet<>();
    public String getId() {
        return id;
    }
    public Group(String id) {
        this.id = id;
    }
    public void addUser(User user) {
        members.add(user);
    }
    public void removeUser(User user) {
        members.remove(user);
    } 
    public HashSet<User> getMembers() {
        return members;
    }
}
