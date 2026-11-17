package lyricapiv2.server;

public final class ShutdownNotice {

    public static final String MESSAGE = """
            TL;DR: lyrics-api is no longer maintained. Musixmatch decided to be a pussy and go after this project instead of securing their own API. All Musixmatch integrations have been removed from v1 and v2, and every endpoint now returns this notice.

Recently, someone from Musixmatch named Martino Bonfiglioli decided to take the easy route: instead of securing their own API, he sent a legal threat to this project and demanded that every Musixmatch integration, token, cached lyric, and reference to Musixmatch as a source be removed.

So I did exactly that. This project is archived. It will not receive updates, bug fixes, or support.

If you actually want Musixmatch lyrics, use their official API: https://developer.musixmatch.com
            """;

    private ShutdownNotice() {
    }
}
