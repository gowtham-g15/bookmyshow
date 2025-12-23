package PATTERN.Proxy;

public class Main {
    public static void main(String[] args) {

        Youtube proxy = new Youtube("mp4");
        proxy.playVideo("example_video.mp4");
    }
}
