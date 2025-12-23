package PATTERN.Proxy;

public class Proxy {
    private Youtube youtube;   
    private String url;

    public Proxy(String url) {
        this.url = url;
    }

    public void playVideo(String videoId) {
        if (youtube == null) {    
            youtube = new Youtube(url);
        }
        System.out.println("Proxy: Checking or logging before playing...");
        youtube.playVideo(videoId);
    }
}
