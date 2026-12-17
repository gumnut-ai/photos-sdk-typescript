// File generated from our OpenAPI spec. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as Shared from './shared';
import { APIPromise } from '../core/api-promise';
import { CursorPage, type CursorPageParams, PagePromise } from '../core/pagination';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Named people, each built from clustered faces.
 */
export class People extends APIResource {
  /**
   * Creates a person record to group faces, or reuses a matching named person
   * without changing it. Does not delete existing records or move faces. The API
   * checks names within the library, including hidden people, ignoring case and
   * surrounding whitespace. Returns 201 for a new record or 200 for an existing
   * matching name. Only supplied create fields must match; omitted fields leave
   * existing values intact. A different supplied value returns 409 without changing
   * the record; repeating that request does not resolve the conflict. Unnamed
   * creates always make a new person. A new person record groups faces. The record
   * may initially have no name and no faces.
   *
   * To assign an existing face to an existing person, update the face's `person_id`.
   */
  create(body: PersonCreateParams, options?: RequestOptions): APIPromise<PersonResponse> {
    return this._client.post('/api/people', { body, ...options });
  }

  /**
   * Fetches one person's metadata by ID (name, asset count, thumbnail, etc.). The
   * response is metadata only; to get the photos that contain this person, list or
   * search assets with `person_ids`.
   */
  retrieve(
    personID: string,
    query: PersonRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<PersonResponse> {
    return this._client.get(path`/api/people/${personID}`, { query, ...options });
  }

  /**
   * Updates a person's name, birth date, visibility, favorite status, or thumbnail.
   * Supplied values overwrite current metadata; there is no automatic undo. Omitted
   * fields are unchanged. Does not delete the person or face detections. Renaming to
   * another record's name in the same library, including hidden people returns 409.
   * Names ignore case and surrounding whitespace; retrying the same collision does
   * not resolve it. Typical use: assigning a name ('name this face cluster "Alice"')
   * or choosing a better thumbnail.
   *
   * Does not move faces between people; update a face's `person_id` for that. To
   * change several people in one request, update multiple people instead.
   */
  update(personID: string, body: PersonUpdateParams, options?: RequestOptions): APIPromise<PersonResponse> {
    return this._client.patch(path`/api/people/${personID}`, { body, ...options });
  }

  /**
   * Returns a paginated list of person records, which may be named or unnamed and
   * may have zero or more faces, ordered according to `sort` (newest first by
   * default), optionally filtered by asset, album, name, or ID.
   *
   * By default only named people who are not hidden are returned; pass
   * `name_filter=all` to include unnamed people (or `name_filter=unnamed` for only
   * those), and `include_hidden=true` to include hidden people.
   *
   * To list the faces of a specific person, list faces with `person_id`.
   *
   * **Pagination** is cursor-based: when `has_more` is true, pass the `id` of the
   * last person in `data` as `starting_after_id` to fetch the next page.
   */
  list(
    query: PersonListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PersonResponsesCursorPage, PersonResponse> {
    return this._client.getAPIList('/api/people', CursorPage<PersonResponse>, { query, ...options });
  }

  /**
   * Deletes the person record; the faces that were attached to this person are not
   * deleted — they become unassigned and will be re-clustered on the next clustering
   * pass. Its bodies stay, with no person.
   *
   * To detach a specific face without deleting the whole person, update the face
   * with `person_id=null`. To remove a face detection entirely, delete the face.
   *
   * If a concurrent change to the person's faces collides with the deletion, it
   * returns 409 and nothing is deleted; retry the request unchanged.
   */
  delete(personID: string, options?: RequestOptions): APIPromise<Shared.DeletionResponse> {
    return this._client.delete(path`/api/people/${personID}`, options);
  }

  /**
   * Updates name, birth date, visibility, favorite status, or thumbnail on multiple
   * people in one transactional call. Each item carries the target person id and the
   * per-person change — different fields can be changed on different people in the
   * same request. Atomic: a duplicate id, an unknown or inaccessible id, or any
   * per-item failure rejects the whole batch and writes nothing.
   *
   * Items apply in request order, and each rename is checked against the names left
   * by earlier items: swapping two people's names, or giving two people the same
   * name, returns 409. Renaming to another record's name in the same library,
   * including hidden people, also returns 409. Names ignore case and surrounding
   * whitespace; retrying the same collision does not resolve it.
   *
   * Each change has the same fields and semantics as a single-person update.
   */
  bulkUpdatePeople(
    body: PersonBulkUpdatePeopleParams,
    options?: RequestOptions,
  ): APIPromise<PersonBulkUpdatePeopleResponse> {
    return this._client.post('/api/people/bulk-update', { body, ...options });
  }

  /**
   * Merges one or more source people into the primary person identified by the URL.
   * All faces and bodies from source people are reassigned to the primary person.
   * Source people are permanently deleted (this cannot be undone).
   *
   * In the degenerate case where the primary and all sources are unnamed and have
   * zero faces, the primary is deleted too, its bodies are left with no person, and
   * the response is `204 No Content`.
   *
   * If a concurrent change to the people's faces collides with the merge, it returns
   * 409 and nothing is merged; retry the request unchanged.
   */
  merge(personID: string, body: PersonMergeParams, options?: RequestOptions): APIPromise<PersonResponse> {
    return this._client.post(path`/api/people/${personID}/merge`, { body, ...options });
  }
}

export type PersonResponsesCursorPage = CursorPage<PersonResponse>;

/**
 * Cohesion metrics for a Person's face cluster — surfaced via
 * `include=cluster_metrics` on the people endpoints. These describe how tight the
 * cluster is in embedding space (lower = more cohesive).
 */
export interface ClusterMetricsResponse {
  /**
   * Number of faces that fed into the centroid and pairwise metrics. This is the
   * cluster-membership count, **not** the same as `asset_count` — `face_count`
   * counts every face row, while `asset_count` counts distinct assets, including
   * those linked by a body (one asset can contribute multiple faces of the same
   * person).
   */
  face_count: number;

  /**
   * Mean pairwise cosine distance between faces in this person's cluster.
   */
  pairwise_mean: number;

  /**
   * 90th-percentile pairwise cosine distance between faces in this person's cluster.
   * Lower = more cohesive cluster.
   */
  pairwise_p90: number;
}

/**
 * Represents a person identified through face clustering and recognition.
 */
export interface PersonResponse {
  /**
   * Unique person identifier with 'person\_' prefix
   */
  id: string;

  /**
   * When this person record was created
   */
  created_at: string;

  /**
   * Whether this person is marked as a favorite. Null for a caller who reaches it
   * only through a shared album (in the Gumnut app, a `guest` library).
   */
  is_favorite: boolean | null;

  /**
   * Whether this person should be hidden from the UI. Hidden people are never
   * returned to a caller who reaches it only through a shared album (in the Gumnut
   * app, a `guest` library).
   */
  is_hidden: boolean;

  /**
   * When this person record was last updated
   */
  updated_at: string;

  /**
   * Number of unique photos this person appears in, by a face or a body linked to
   * them, or null if not computed
   */
  asset_count?: number | null;

  /**
   * Asset variants from this person's thumbnail face. May be null when embedded in
   * an AssetResponse; use /api/people endpoints for full person data.
   */
  asset_urls?: { [key: string]: Shared.AssetVariant } | null;

  /**
   * Optional birth date of this person
   */
  birth_date?: string | null;

  /**
   * Cohesion metrics for a Person's face cluster — surfaced via
   * `include=cluster_metrics` on the people endpoints. These describe how tight the
   * cluster is in embedding space (lower = more cohesive).
   */
  cluster_metrics?: ClusterMetricsResponse | null;

  /**
   * Name assigned to this person, or null when unnamed. Names supplied as text on
   * create or update are trimmed and must not be blank.
   */
  name?: string | null;

  /**
   * ID of the face resource used as this person's thumbnail. For a caller who
   * reaches it only through a shared album (in the Gumnut app, a `guest` library),
   * null unless that face is on a photo in the album being listed.
   */
  thumbnail_face_id?: string | null;
}

/**
 * Empty acknowledgment returned by a bulk people update.
 */
export interface PersonBulkUpdatePeopleResponse {}

export type PersonDeleteResponse = Shared.DeletionResponse;

export interface PersonCreateParams {
  /**
   * Optional birth date (ISO 8601 date, YYYY-MM-DD) for this person.
   */
  birth_date?: string | null;

  /**
   * If true, the person is marked as a favorite. Defaults to false.
   */
  is_favorite?: boolean | null;

  /**
   * If true, the person is hidden from default listings. Defaults to false.
   */
  is_hidden?: boolean | null;

  /**
   * Library to create the person in. With all-library scope, this ID is optional for
   * a single live (non-trashed) library and required for multiple live libraries.
   * With a credential restricted to selected libraries, always pass an allowed ID or
   * the request returns 403.
   */
  library_id?: string | null;

  /**
   * Display name for the new person (e.g., 'Alice'). Optional — unnamed people can
   * be named later by updating the person. If supplied, it must not be blank;
   * surrounding whitespace is trimmed.
   */
  name?: string | null;

  /**
   * ID of the face to use as this person's thumbnail (with `face_` prefix). Carried
   * by the entries of an asset's `faces` field (returned with `include=faces`). The
   * face need not already be assigned to a person.
   */
  thumbnail_face_id?: string | null;
}

export interface PersonRetrieveParams {
  /**
   * Opt-in expansion fields. Supported values: `cluster_metrics` (adds the nested
   * `cluster_metrics` object when the person has a populated centroid). Accepts
   * multiple `include=` query params or a single comma-delimited value.
   */
  include?: Array<string> | null;
}

export interface PersonUpdateParams {
  /**
   * New birth date (ISO 8601 date). Omit to leave unchanged.
   */
  birth_date?: string | null;

  /**
   * Mark or unmark this person as a favorite. Omit to leave unchanged.
   */
  is_favorite?: boolean;

  /**
   * Hide or unhide this person. Omit to leave unchanged.
   */
  is_hidden?: boolean;

  /**
   * New display name; must not be blank. Surrounding whitespace is trimmed. Omit to
   * leave unchanged; pass `null` to clear the name.
   */
  name?: string | null;

  /**
   * New thumbnail face ID for this person. Omit to leave unchanged. List faces with
   * `person_id` to enumerate a person's faces.
   */
  thumbnail_face_id?: string | null;
}

export interface PersonListParams extends CursorPageParams {
  /**
   * Return only people who appear in at least one asset of this album, by a face or
   * a body linked to them. Useful for 'who is in this album?'. Each person's
   * `asset_count`, and the `asset_count_*` sorts, then count only the album's
   * photos.
   */
  album_id?: string | null;

  /**
   * Return only people in this asset, by a face or a body linked to them. Useful for
   * 'who is in this photo?'.
   */
  asset_id?: string | null;

  /**
   * Look up specific people by ID (max 200; each ID has the `person_` prefix).
   * Accepts multiple `ids=` query params or a single comma-delimited value (e.g.,
   * `ids=person_1,person_2`). When set, `name_filter` defaults to `all` and
   * `include_hidden` defaults to `true` so unnamed and hidden people are included in
   * the lookup.
   */
  ids?: Array<string> | null;

  /**
   * Opt-in expansion fields. Supported values: `cluster_metrics` (adds the nested
   * `cluster_metrics` object — `pairwise_p90`, `pairwise_mean`, `face_count` — for
   * each Person with a populated centroid). Accepts multiple `include=` query params
   * or a single comma-delimited value. Unknown values return 422.
   */
  include?: Array<string> | null;

  /**
   * Include people marked hidden (`is_hidden`). Defaults to `false`, or to `true`
   * when `ids` is provided, so lookups by ID still return hidden people.
   */
  include_hidden?: boolean | null;

  /**
   * Library to list from. With all-library scope, this ID is optional for a single
   * live (non-trashed) library and required for multiple live libraries. With a
   * credential restricted to selected libraries, always pass an allowed ID or the
   * request returns 403.
   */
  library_id?: string | null;

  /**
   * Filter by name using case-insensitive substring matching. Use this to resolve a
   * user-supplied name like 'Alice' into a `person_id` for the `person_ids` filter
   * of an asset list or search.
   */
  name?: string | null;

  /**
   * Filter by name nullness. Defaults to `named` (non-null names), or `all` when
   * `ids` is provided.
   */
  name_filter?: 'named' | 'unnamed' | 'all' | null;

  /**
   * Sort order for results: `created_at_desc` (newest people first; default) /
   * `created_at_asc`, `name_asc` / `name_desc` (alphabetical by name, locale-aware;
   * unnamed people always sort last), or `asset_count_desc` / `asset_count_asc` (by
   * number of photos the person appears in). Name sorts cannot be combined with
   * `name_filter=unnamed`.
   */
  sort?:
    | 'created_at_desc'
    | 'created_at_asc'
    | 'name_asc'
    | 'name_desc'
    | 'asset_count_desc'
    | 'asset_count_asc';
}

export interface PersonBulkUpdatePeopleParams {
  /**
   * List of per-person updates. Each item carries the target person id and the
   * change to apply to it; different fields can be changed on different people in
   * the same request. Up to 200 items per request.
   */
  updates: Array<PersonBulkUpdatePeopleParams.Update>;
}

export namespace PersonBulkUpdatePeopleParams {
  /**
   * One person update in a bulk request.
   */
  export interface Update {
    /**
     * Person ID (with the `person_` prefix) to apply this change to.
     */
    id: string;

    /**
     * The change to apply to this person. Same shape as the body of a single-person
     * update — same fields, same validation; omitted fields are unchanged.
     */
    change: Update.Change;
  }

  export namespace Update {
    /**
     * The change to apply to this person. Same shape as the body of a single-person
     * update — same fields, same validation; omitted fields are unchanged.
     */
    export interface Change {
      /**
       * New birth date (ISO 8601 date). Omit to leave unchanged.
       */
      birth_date?: string | null;

      /**
       * Mark or unmark this person as a favorite. Omit to leave unchanged.
       */
      is_favorite?: boolean;

      /**
       * Hide or unhide this person. Omit to leave unchanged.
       */
      is_hidden?: boolean;

      /**
       * New display name; must not be blank. Surrounding whitespace is trimmed. Omit to
       * leave unchanged; pass `null` to clear the name.
       */
      name?: string | null;

      /**
       * New thumbnail face ID for this person. Omit to leave unchanged. List faces with
       * `person_id` to enumerate a person's faces.
       */
      thumbnail_face_id?: string | null;
    }
  }
}

export interface PersonMergeParams {
  /**
   * IDs of the people to merge into the primary person. These people will be deleted
   * after their faces are moved.
   */
  source_person_ids: Array<string>;
}

export declare namespace People {
  export {
    type ClusterMetricsResponse as ClusterMetricsResponse,
    type PersonResponse as PersonResponse,
    type PersonBulkUpdatePeopleResponse as PersonBulkUpdatePeopleResponse,
    type PersonDeleteResponse as PersonDeleteResponse,
    type PersonResponsesCursorPage as PersonResponsesCursorPage,
    type PersonCreateParams as PersonCreateParams,
    type PersonRetrieveParams as PersonRetrieveParams,
    type PersonUpdateParams as PersonUpdateParams,
    type PersonListParams as PersonListParams,
    type PersonBulkUpdatePeopleParams as PersonBulkUpdatePeopleParams,
    type PersonMergeParams as PersonMergeParams,
  };
}
