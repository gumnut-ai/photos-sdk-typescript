// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as Shared from '../shared';
import * as AssetsAssociationsAPI from './assets-associations';
import {
  AlbumAssetAssociation,
  AssetsAssociationAddParams,
  AssetsAssociationAddResponse,
  AssetsAssociationRemoveParams,
  AssetsAssociationRemoveResponse,
  AssetsAssociations,
} from './assets-associations';
import * as LinkAPI from './link';
import {
  AlbumLinkJoinResponse,
  AlbumLinkPreviewResponse,
  AlbumLinkResponse,
  AlbumLinkSettings,
  Link,
  LinkJoinParams,
  LinkPreviewParams,
  LinkUpdateParams,
} from './link';
import * as MembersAPI from './members';
import {
  AlbumMemberPage,
  AlbumMemberResponse,
  AlbumMemberResponsesCursorPage,
  AlbumMembershipResponse,
  MemberListParams,
  MemberRemoveParams,
  MemberUpdateParams,
  Members,
} from './members';
import { APIPromise } from '../../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * User-curated collections of assets.
 */
export class Albums extends APIResource {
  assetsAssociations: AssetsAssociationsAPI.AssetsAssociations = new AssetsAssociationsAPI.AssetsAssociations(
    this._client,
  );
  link: LinkAPI.Link = new LinkAPI.Link(this._client);
  members: MembersAPI.Members = new MembersAPI.Members(this._client);

  /**
   * Creates an empty album, or reuses a matching album without changing it. The API
   * checks names within the library, ignoring case and surrounding whitespace.
   * Returns 201 for a new record or 200 for an existing matching name. Only supplied
   * create fields must match; omitted fields leave existing values intact. A
   * different supplied value returns 409 without changing the record; repeating that
   * request does not resolve the conflict. Omitting the name uses the default name
   * New Album. Albums in trash are ignored: a name used only by an album in trash
   * creates a new album. A new album starts empty; add assets to it to populate it.
   * A reused album may already contain assets. Does not delete existing records. To
   * rename an existing album, update it instead of creating a new one.
   */
  create(body: AlbumCreateParams, options?: RequestOptions): APIPromise<AlbumResponse> {
    return this._client.post('/api/albums', { body, ...options });
  }

  /**
   * Fetches one album's metadata by ID (name, description, cover, counts). The
   * response is metadata only and does not include the album's assets — to get them,
   * list assets with `album_id`. Returns an album in trash too, with `trashed_at`
   * set; its assets are hidden until it is restored.
   */
  retrieve(albumID: string, options?: RequestOptions): APIPromise<AlbumResponse> {
    return this._client.get(path`/api/albums/${albumID}`, options);
  }

  /**
   * Updates album metadata (name, description, and/or cover). Changes overwrite
   * current metadata; there is no automatic undo. Omitted fields and a null name are
   * unchanged; a null description or cover clears that field. Does not delete the
   * album or its assets. Renaming to another live album's name in the same library
   * returns 409. Names ignore case and surrounding whitespace; retrying the same
   * collision does not resolve it. An album in trash returns 404 until it is
   * restored. Does not change which assets are in the album; add or remove the
   * album's assets for that.
   */
  update(albumID: string, body: AlbumUpdateParams, options?: RequestOptions): APIPromise<AlbumResponse> {
    return this._client.patch(path`/api/albums/${albumID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of albums ordered by creation time (newest first),
   * optionally filtered by name, asset membership or ID. Use this to enumerate a
   * user's albums or to find which albums contain a specific asset (via `asset_id`).
   *
   * By default albums in trash are excluded. Pass `state=trashed` to list them, most
   * recently trashed first, or `state=all` for both.
   *
   * Returns album metadata only — to list the assets inside an album, list assets
   * with `album_id`.
   *
   * In the Gumnut app, for a `guest` library from the library list, only the live
   * albums the user joined are listed, so `state=trashed` lists none.
   *
   * **Pagination** is cursor-based: when `has_more` is true, pass the `id` of the
   * last album in `data` as `starting_after_id` to fetch the next page.
   */
  list(
    query: AlbumListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<AlbumResponsesCursorPage, AlbumResponse> {
    return this._client.getAPIList('/api/albums', CursorPage<AlbumResponse>, { query, ...options });
  }

  /**
   * Permanently deletes an album that is in trash, with its asset links. The assets
   * stay in the library. Only the library owner can do this, and it cannot be
   * undone. Returns 409 if the album is not in trash — move it to trash first.
   * Succeeds without a change if the album is already gone. Albums in trash are also
   * deleted after 90 days.
   */
  delete(albumID: string, options?: RequestOptions): APIPromise<Shared.DeletionResponse> {
    return this._client.delete(path`/api/albums/${albumID}`, options);
  }

  /**
   * Restores an album from trash with the same ID, name, description, cover and
   * assets. Assets permanently deleted while the album was in trash are gone from
   * it; assets in trash stay hidden until they are restored. Succeeds on an album
   * that is not in trash, so repeating it or racing another member's restore is
   * harmless. Returns the album. If a live album now has the same name, ignoring
   * case and surrounding whitespace, returns 409 and the album stays in trash;
   * rename the live album, then restore. Reverses moving an album to trash; list
   * albums with `state=trashed` to find them. To restore photos, restore the assets.
   */
  restore(albumID: string, options?: RequestOptions): APIPromise<AlbumResponse> {
    return this._client.post(path`/api/albums/${albumID}/restore`, options);
  }

  /**
   * Moves the album to trash. It disappears from album lists, album filters and
   * search for every member of the library, but keeps its name, description, cover
   * and assets. The assets themselves stay in the library. Idempotent: trashing an
   * album already in trash changes nothing. An album in trash is permanently deleted
   * after 90 days. While in trash, fetching it by ID returns it with `trashed_at`
   * set, its name is free for another album, and it cannot be updated or have assets
   * added or removed. Restore the album to undo it. The library owner can
   * permanently delete an album in trash before the retention period ends. To trash
   * its photos as well, move the assets to trash.
   */
  trash(albumID: string, options?: RequestOptions): APIPromise<Shared.DeletionResponse> {
    return this._client.post(path`/api/albums/${albumID}/trash`, options);
  }
}

export type AlbumResponsesCursorPage = CursorPage<AlbumResponse>;

/**
 * Represents a collection of assets organized by the user.
 */
export interface AlbumResponse {
  /**
   * Unique album identifier with 'album\_' prefix
   */
  id: string;

  /**
   * Number of live assets in this album. Excludes assets in trash.
   */
  asset_count: number;

  /**
   * When this album was created
   */
  created_at: string;

  /**
   * Display name of the album. Names supplied as text on create or update are
   * trimmed and must not be blank.
   */
  name: string;

  /**
   * The caller's role in this album. For a library member it is at least their
   * library role. In the Gumnut app, when listing or fetching albums, a role they
   * hold on this album alone can raise it.
   */
  role: 'owner' | 'collaborator' | 'contributor' | 'viewer';

  /**
   * When this album was last updated
   */
  updated_at: string;

  /**
   * ID of the asset displayed as the album cover. May be a server-selected default
   * when the album has no explicit cover set, or null when the album has no live
   * assets.
   */
  album_cover_asset_id?: string | null;

  /**
   * Asset variants for the album cover: 'thumbnail'
   */
  asset_urls?: { [key: string]: Shared.AssetVariant } | null;

  /**
   * Optional description text for the album
   */
  description?: string | null;

  /**
   * The newest asset date (local_datetime) in the album, or null if empty
   */
  end_date?: string | null;

  /**
   * The oldest asset date (local_datetime) in the album, or null if empty
   */
  start_date?: string | null;

  /**
   * When this album was moved to trash (ISO 8601, UTC). `null` for live albums.
   * Albums in trash are excluded from default list results, keep their assets, and
   * are permanently deleted after the configured retention window.
   */
  trashed_at?: string | null;
}

export type AlbumDeleteResponse = Shared.DeletionResponse;

export type AlbumTrashResponse = Shared.DeletionResponse;

export interface AlbumCreateParams {
  /**
   * Optional free-form description shown alongside the album name.
   */
  description?: string | null;

  /**
   * Library to create the album in. With all-library scope, this ID is optional for
   * a single live (non-trashed) library and required for multiple live libraries.
   * With a credential restricted to selected libraries, always pass an allowed ID or
   * the request returns 403.
   */
  library_id?: string | null;

  /**
   * Display name for the new album. Optional; callers that need to name an album can
   * set it here or by updating the album after creation. If supplied, it must not be
   * blank; surrounding whitespace is trimmed.
   */
  name?: string | null;
}

export interface AlbumUpdateParams {
  /**
   * Asset ID (with `asset_` prefix) to use as the album cover. Must be a live asset
   * already in the album. Pass `null` to clear the explicit cover. Omit to leave
   * unchanged.
   */
  album_cover_asset_id?: string | null;

  /**
   * New free-form description for the album. Pass `null` to clear the description.
   * Omit to leave unchanged.
   */
  description?: string | null;

  /**
   * New display name for the album; must not be blank. Surrounding whitespace is
   * trimmed. Omit or pass `null` to leave unchanged.
   */
  name?: string | null;
}

export interface AlbumListParams extends CursorPageParams {
  /**
   * Return only albums that contain this asset. Useful for answering 'which albums
   * is this photo in?'.
   */
  asset_id?: string | null;

  /**
   * Look up specific albums by ID (max 200; each ID has the `album_` prefix).
   * Accepts multiple `ids=` query params or a single comma-delimited value (e.g.,
   * `ids=album_1,album_2`).
   */
  ids?: Array<string> | null;

  /**
   * Library to list albums from. With all-library scope, this ID is optional for a
   * single live (non-trashed) library and required for multiple live libraries. With
   * a credential restricted to selected libraries, always pass an allowed ID or the
   * request returns 403.
   */
  library_id?: string | null;

  /**
   * Filter by name using case-insensitive substring matching. Surrounding whitespace
   * is trimmed; blank values apply no name filter. Characters such as `%` and `_`
   * are matched literally.
   */
  name?: string | null;

  /**
   * Which albums to return: `live` (default; excludes albums in trash), `trashed`
   * (only albums in trash, most recently trashed first), or `all` (both).
   */
  state?: 'live' | 'trashed' | 'all';
}

Albums.AssetsAssociations = AssetsAssociations;
Albums.Link = Link;
Albums.Members = Members;

export declare namespace Albums {
  export {
    type AlbumResponse as AlbumResponse,
    type AlbumDeleteResponse as AlbumDeleteResponse,
    type AlbumTrashResponse as AlbumTrashResponse,
    type AlbumResponsesCursorPage as AlbumResponsesCursorPage,
    type AlbumCreateParams as AlbumCreateParams,
    type AlbumUpdateParams as AlbumUpdateParams,
    type AlbumListParams as AlbumListParams,
  };

  export {
    AssetsAssociations as AssetsAssociations,
    type AlbumAssetAssociation as AlbumAssetAssociation,
    type AssetsAssociationAddResponse as AssetsAssociationAddResponse,
    type AssetsAssociationRemoveResponse as AssetsAssociationRemoveResponse,
    type AssetsAssociationAddParams as AssetsAssociationAddParams,
    type AssetsAssociationRemoveParams as AssetsAssociationRemoveParams,
  };

  export {
    Link as Link,
    type AlbumLinkJoinResponse as AlbumLinkJoinResponse,
    type AlbumLinkPreviewResponse as AlbumLinkPreviewResponse,
    type AlbumLinkResponse as AlbumLinkResponse,
    type AlbumLinkSettings as AlbumLinkSettings,
    type LinkUpdateParams as LinkUpdateParams,
    type LinkJoinParams as LinkJoinParams,
    type LinkPreviewParams as LinkPreviewParams,
  };

  export {
    Members as Members,
    type AlbumMemberPage as AlbumMemberPage,
    type AlbumMemberResponse as AlbumMemberResponse,
    type AlbumMembershipResponse as AlbumMembershipResponse,
    type AlbumMemberResponsesCursorPage as AlbumMemberResponsesCursorPage,
    type MemberUpdateParams as MemberUpdateParams,
    type MemberListParams as MemberListParams,
    type MemberRemoveParams as MemberRemoveParams,
  };
}
