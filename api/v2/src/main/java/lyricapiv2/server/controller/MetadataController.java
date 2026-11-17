package lyricapiv2.server.controller;

import lyricapiv2.server.ShutdownNotice;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v2/metadata")
public class MetadataController {

    @GetMapping
    public ResponseEntity<String> getSongMetadata() {
        return ResponseEntity.ok()
                .contentType(MediaType.TEXT_PLAIN)
                .body(ShutdownNotice.MESSAGE);
    }
}
