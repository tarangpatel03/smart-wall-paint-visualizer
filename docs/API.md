# API

Base path: `/api`. Locally `http://localhost:5000/api`. Requests and responses are JSON.

## Response

Every response, success or error, has this shape:

```json
{
  "requestId": "3f1c…",
  "result": true,
  "message": "OK",
  "payload": {},
  "statusCode": 200
}
```

On an error `result` is `false`, `payload` is `null` and `message` says what went wrong. `requestId` is also sent in the `X-Request-Id` header. In the tables below, "Payload" is the `payload` field. Type names are from [shared/](../shared).

## Session

Register and login set the `token` cookie: a JWT, valid 7 days, `HttpOnly`, `SameSite=Lax`, and `Secure` in production. Send requests with credentials. CORS allows only `CLIENT_ORIGIN`.

Access in the tables: **public** needs no cookie, **user** needs a valid cookie, **admin** also needs the admin role, read from the database on each request.

## Errors

| Status | When                                                        |
| ------ | ----------------------------------------------------------- |
| 400    | Invalid input (the first problem is the message)            |
| 401    | Not signed in, or wrong email or password                   |
| 403    | Admins only                                                 |
| 404    | Unknown route or record. Another user's project is also 404 |
| 409    | Email, brand code or name already used, or option in use    |
| 413    | Body larger than 1 MB                                       |
| 429    | Too many requests                                           |
| 500    | `Internal server error`                                     |

## Limits

- All of `/api`: 300 requests per 15 minutes per address.
- `POST /auth/login`: 10 failed sign-ins per 15 minutes per address. Successful ones do not count.

## Health

| Method | Path      | Access | Payload |
| ------ | --------- | ------ | ------- |
| GET    | `/health` | public | `null`  |

## Auth

| Method | Path             | Access | Body                             | Payload           |
| ------ | ---------------- | ------ | -------------------------------- | ----------------- |
| POST   | `/auth/register` | public | `name`, `email`, `password` (8+) | `PublicUser`, 201 |
| POST   | `/auth/login`    | public | `email`, `password`              | `PublicUser`      |
| POST   | `/auth/logout`   | public |                                  | `null`            |
| GET    | `/auth/me`       | public |                                  | `PublicUser`, or `null` when signed out |

## Colours

| Method | Path                     | Access | Body                | Payload                        |
| ------ | ------------------------ | ------ | ------------------- | ------------------------------ |
| GET    | `/colours`               | user   |                     | `Colour[]`                     |
| GET    | `/colours/all`           | admin  |                     | `Colour[]`                     |
| POST   | `/colours`               | admin  | `SaveColourRequest` | `Colour`, 201                  |
| PUT    | `/colours/:id`           | admin  | `SaveColourRequest` | `Colour`                       |
| DELETE | `/colours/:id`           | admin  |                     | `null`, or the hidden `Colour` |
| PUT    | `/colours/:id/favourite` | user   |                     | `PublicUser`                   |
| DELETE | `/colours/:id/favourite` | user   |                     | `PublicUser`                   |

- `GET /colours` returns active colours, plus others the user's own projects still use.
- Deleting a colour that a project uses hides it instead.
- Only an active colour can be made a favourite.

`SaveColourRequest`, all fields required:

| Field        | Rule                                                                   |
| ------------ | ---------------------------------------------------------------------- |
| `name`       | 1 to 60 characters                                                     |
| `code`       | 1 to 20 characters, unique                                             |
| `hex`        | Like `#A9C7C0`                                                         |
| `brand`      | A name from the brand list                                             |
| `family`     | A name from the colour family list                                     |
| `categories` | Names from the category tag list; may be empty                         |
| `finishes`   | At least one of `Matte`, `Satin`, `Gloss`                              |
| `status`     | `Active`, `Draft`, `Hidden`                                            |

## Patterns

| Method | Path                         | Access | Body                 | Payload                         |
| ------ | ---------------------------- | ------ | -------------------- | ------------------------------- |
| GET    | `/patterns`                  | user   |                      | `Pattern[]`                     |
| GET    | `/patterns/all`              | admin  |                      | `Pattern[]`                     |
| POST   | `/patterns/upload-signature` | admin  |                      | `UploadSignature`               |
| POST   | `/patterns`                  | admin  | `SavePatternRequest` | `Pattern`, 201                  |
| PUT    | `/patterns/:id`              | admin  | `SavePatternRequest` | `Pattern`                       |
| DELETE | `/patterns/:id`              | admin  |                      | `null`, or the hidden `Pattern` |
| PUT    | `/patterns/:id/favourite`    | user   |                      | `PublicUser`                    |
| DELETE | `/patterns/:id/favourite`    | user   |                      | `PublicUser`                    |

- `GET /patterns` returns active patterns, plus others the user's own projects still use.
- Deleting a pattern that a project uses hides it instead. An unused one is deleted with its uploaded image.
- The kind of a pattern that a project uses cannot change (409).
- Only an active pattern can be made a favourite.

`SavePatternRequest`:

| Field           | Rule                                                              |
| --------------- | ----------------------------------------------------------------- |
| `name`          | 1 to 60 characters, unique                                        |
| `description`   | 1 to 200 characters                                               |
| `kind`          | `motif`, `wallpaper`                                              |
| `style`         | A name from the style list                                        |
| `imageUrl`      | A new upload from the patterns folder, or the current image's URL |
| `imagePublicId` | Required with a new upload, left out otherwise                    |
| `status`        | `Active`, `Draft`, `Hidden`                                       |

Upload the image as for a photo below, with the signature from `/patterns/upload-signature`: PNG, WebP or JPG, shrunk to 1024 px.

## Options

The admin's lists, used by colours and patterns.

| Method | Path           | Access | Body                | Payload           |
| ------ | -------------- | ------ | ------------------- | ----------------- |
| GET    | `/options`     | user   |                     | `ListOption[]`    |
| POST   | `/options`     | admin  | `SaveOptionRequest` | `ListOption`, 201 |
| PUT    | `/options/:id` | admin  | `SaveOptionRequest` | `ListOption`      |
| DELETE | `/options/:id` | admin  |                     | `null`            |

- `type` is `brand`, `family`, `category` or `style`, and cannot change.
- `name` is 1 to 30 characters, unique in its list ignoring case.
- `dotHex`, like `#A9C7C0`, is required for a `family` and not allowed otherwise.
- A rename updates every colour or pattern that uses the old name.
- An option that any colour or pattern uses, hidden ones included, cannot be deleted (409).
- Saving a colour or pattern with a name that is not in its list is 400.

## Projects

| Method | Path                         | Access | Body                        | Payload               |
| ------ | ---------------------------- | ------ | --------------------------- | --------------------- |
| POST   | `/projects/upload-signature` | user   |                             | `UploadSignature`     |
| POST   | `/projects`                  | user   | `CreateProjectRequest`      | `Project`, 201        |
| GET    | `/projects`                  | user   |                             | `ProjectSummary[]`    |
| GET    | `/projects/all`              | admin  |                             | `AdminDesign[]`       |
| GET    | `/projects/:id`              | user   |                             | `Project`             |
| PUT    | `/projects/:id/walls`        | user   | `walls`: `Wall[]`           | `Project`             |
| PUT    | `/projects/:id/design`       | user   | `SaveDesignRequest`         | `Project`             |
| PATCH  | `/projects/:id`              | user   | `name` and/or `isFavourite` | `ProjectSummary`      |
| POST   | `/projects/:id/duplicate`    | user   |                             | `ProjectSummary`, 201 |
| DELETE | `/projects/:id`              | user   |                             | `null`                |

- Both lists hold saved designs only, newest first.
- A user reaches only their own projects.
- Deleting removes pictures from Cloudinary that no other project uses.

Uploading a photo:

1. Ask for an `UploadSignature`.
2. Post the file to `https://api.cloudinary.com/v1_1/<cloudName>/image/upload` with `file`, `api_key`, `signature` and every field of `params`.
3. Send the returned `secure_url`, `public_id`, `width` and `height` as `imageUrl`, `imagePublicId`, `imageWidth` and `imageHeight` to `POST /projects`.

Rules:

- `name`: up to 60 characters. Empty on create becomes `Untitled room`; on rename it is required.
- Picture URLs and ids must come from this app's Cloudinary upload folder.
- The photo type must be allowed by the settings.
- `walls`: up to 30. Points are in percent of the photo. A wall has up to 200 points, 100 brush strokes of 2000 points and 200 eraser strokes.
- `trials`: 1 to 4. `activeTrialId` must be one of them. `opacity` 20 to 100, `brightness` -20 to 20.
- A trial's optional `wallPatterns` maps a wall id to `patternId`, optional `colourId`, `size` 50 to 200, `rotation` -180 to 180 (whole numbers) and 4 `corners` in percent of the photo.

## Settings

| Method | Path        | Access | Body          | Payload       |
| ------ | ----------- | ------ | ------------- | ------------- |
| GET    | `/settings` | public |               | `AppSettings` |
| PUT    | `/settings` | admin  | `AppSettings` | `AppSettings` |

`appName` 1 to 40 characters, `maxUploadMb` a whole number from 1 to 10, `allowedTypes` at least one of `jpg`, `png`, `webp`, `defaultFinish` `Matte`, `Satin` or `Gloss`. The upload size limit is checked in the browser, not by the server.

## Admin

| Method | Path        | Access | Payload       |
| ------ | ----------- | ------ | ------------- |
| GET    | `/users`    | admin  | `AdminUser[]` |
| GET    | `/overview` | admin  | `Overview`    |

`Overview` compares the last 30 days with the 30 days before, with days in UTC.
