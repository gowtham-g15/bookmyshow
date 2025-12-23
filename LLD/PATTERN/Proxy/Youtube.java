package PATTERN.Proxy;

public class Youtube {
    private String url;
    public Youtube(String url) {
        this.url = url;
        load();
    }
    private void load() {
        System.out.println("Loading video from " + url);
    }
    public void playVideo(String videoId) {
        System.out.println("Playing video: " + videoId);
    }
}
