package PATTERN.Bulider;
 class User {
    private String name;
    private int rollNo;
    private String place;

    public String getname() {
        return name;
    }
    public int getRollNo() {
        return rollNo;
    }
    public String getPlace() {
        return place;
    }
    private User(Builder builder) {
        this.name = builder.name;
        this.rollNo = builder.rollNo;
        this.place = builder.place;
    }

   static class Builder {
        String name;
        int rollNo;
        String place;
        public Builder setName(String name) {
            this.name = name;
            return this;
        }
        public Builder setRollNo(int rollNo) {
            this.rollNo = rollNo;
            return this;
        }
        public Builder setPlace(String place) {
            this.place = place;
            return this;
        }
        public User build() {
            return new User(this);
        }
    }

}
